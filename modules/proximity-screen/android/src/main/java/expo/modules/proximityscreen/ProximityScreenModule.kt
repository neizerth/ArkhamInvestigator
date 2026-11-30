package expo.modules.proximityscreen

import android.app.Activity
import android.content.Context
import android.graphics.Color
import android.graphics.PixelFormat
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.util.Log
import android.view.Gravity
import android.view.View
import android.view.WindowManager
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Proximity-driven screen blanking.
 *
 * HyperOS often ignores [PowerManager.PROXIMITY_SCREEN_OFF_WAKE_LOCK] for 3p apps —
 * blanking is done via WindowManager overlay (+ JS Modal). Wake lock is still acquired
 * when supported.
 *
 * Important: prefer the *non*-wake-up proximity sensor. Xiaomi wake-up prox often
 * delivers no events while the screen is already interactive.
 */
class ProximityScreenModule : Module(), SensorEventListener {
  private var sensorManager: SensorManager? = null
  private var proximitySensor: Sensor? = null
  private var wakeLock: PowerManager.WakeLock? = null
  private var activated = false
  private var near = false
  private var lastValue = Float.NaN
  private var eventCount = 0
  private var savedBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE
  private var dimmed = false
  private var overlay: View? = null
  private var lastEmitAt = 0L
  private val mainHandler = Handler(Looper.getMainLooper())
  private val reClearKeepScreenOn = Runnable { clearKeepScreenOn() }
  private val unblankRetryShort = Runnable {
    runOnUiThread { activity ->
      overlay?.let { view ->
        removeOverlayView(activity, view)
        overlay = null
      }
      restoreBrightness(activity)
    }
  }
  private val unblankRetryLong = Runnable {
    runOnUiThread { activity ->
      overlay?.let { view ->
        removeOverlayView(activity, view)
        overlay = null
      }
      restoreBrightness(activity)
      if (!near) {
        emitProximity(force = true)
      }
    }
  }

  override fun definition() = ModuleDefinition {
    Name("ProximityScreen")

    Events("onProximityChange")

    OnCreate {
      val context = appContext.reactContext ?: return@OnCreate
      sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as? SensorManager
      proximitySensor = pickProximitySensor(sensorManager)
      Log.i(TAG, "picked sensor=${proximitySensor?.name} wakeup=${proximitySensor?.isWakeUpSensor}")
    }

    OnDestroy {
      deactivateInternal()
    }

    AsyncFunction("isAvailableAsync") {
      proximitySensor != null
    }

    AsyncFunction("getSensorInfoAsync") {
      val sm = sensorManager
      val sensor = proximitySensor
      if (sensor == null) {
        return@AsyncFunction mapOf(
          "available" to false,
          "sensors" to emptyList<Map<String, Any>>()
        )
      }
      val all = sm?.getSensorList(Sensor.TYPE_PROXIMITY)?.map { s ->
        mapOf(
          "name" to s.name,
          "vendor" to s.vendor,
          "maxRange" to s.maximumRange.toDouble(),
          "wakeup" to s.isWakeUpSensor,
          "selected" to (s === sensor || s.name == sensor.name),
        )
      } ?: emptyList()
      mapOf(
        "available" to true,
        "name" to sensor.name,
        "vendor" to sensor.vendor,
        "maxRange" to sensor.maximumRange.toDouble(),
        "wakeup" to sensor.isWakeUpSensor,
        "wakeLockSupported" to isWakeLockSupported(),
        "sensors" to all,
      )
    }

    Function("isActivated") {
      activated
    }

    Function("getProximityState") {
      near
    }

    AsyncFunction("activate") {
      activateInternal()
    }

    AsyncFunction("deactivate") {
      deactivateInternal()
    }

    AsyncFunction("setBlanked") { blanked: Boolean ->
      if (blanked) blankScreen() else unblankScreen()
    }
  }

  private fun pickProximitySensor(sm: SensorManager?): Sensor? {
    if (sm == null) return null
    val list = sm.getSensorList(Sensor.TYPE_PROXIMITY)
    // Prefer non-wake-up — delivers while screen is on (Xiaomi).
    list.firstOrNull { !it.isWakeUpSensor }?.let { return it }
    sm.getDefaultSensor(Sensor.TYPE_PROXIMITY, false)?.let { return it }
    list.firstOrNull()?.let { return it }
    return sm.getDefaultSensor(Sensor.TYPE_PROXIMITY)
  }

  private fun isWakeLockSupported(): Boolean {
    val context = appContext.reactContext ?: return false
    val pm = context.getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return false
    @Suppress("DEPRECATION")
    return pm.isWakeLockLevelSupported(PowerManager.PROXIMITY_SCREEN_OFF_WAKE_LOCK)
  }

  private fun activateInternal() {
    if (activated) return
    val context = appContext.reactContext ?: return
    // Re-pick in case OnCreate ran before sensors were ready.
    if (proximitySensor == null) {
      proximitySensor = pickProximitySensor(sensorManager)
    }
    val sensor = proximitySensor ?: return
    val sm = sensorManager ?: return

    eventCount = 0
    lastValue = Float.NaN
    near = false

    val powerManager = context.getSystemService(Context.POWER_SERVICE) as PowerManager
    @Suppress("DEPRECATION")
    if (powerManager.isWakeLockLevelSupported(PowerManager.PROXIMITY_SCREEN_OFF_WAKE_LOCK)) {
      @Suppress("DEPRECATION")
      val lock = powerManager.newWakeLock(
        PowerManager.PROXIMITY_SCREEN_OFF_WAKE_LOCK,
        "Investigator:ProximityScreen"
      )
      lock.setReferenceCounted(false)
      try {
        lock.acquire()
        Log.i(TAG, "proximity wake lock acquired")
      } catch (e: Exception) {
        Log.w(TAG, "proximity wake lock acquire failed", e)
      }
      wakeLock = lock
    } else {
      Log.w(TAG, "PROXIMITY_SCREEN_OFF_WAKE_LOCK not supported")
    }

    clearKeepScreenOn()
    mainHandler.removeCallbacks(reClearKeepScreenOn)
    mainHandler.postDelayed(reClearKeepScreenOn, 150)
    mainHandler.postDelayed(reClearKeepScreenOn, 500)

    // Register selected + every other prox sensor (Xiaomi sometimes exposes several).
    var registered = 0
    val sensors = LinkedHashSet<Sensor>()
    sensors.add(sensor)
    sm.getSensorList(Sensor.TYPE_PROXIMITY)?.let { sensors.addAll(it) }
    for (s in sensors) {
      if (sm.registerListener(this, s, SensorManager.SENSOR_DELAY_FASTEST)) {
        registered++
        Log.i(TAG, "registered ${s.name} wakeup=${s.isWakeUpSensor} max=${s.maximumRange}")
      } else {
        Log.w(TAG, "failed to register ${s.name}")
      }
    }
    Log.i(TAG, "registeredCount=$registered")

    activated = true
    emitProximity(force = true)
  }

  private fun deactivateInternal() {
    mainHandler.removeCallbacks(reClearKeepScreenOn)
    mainHandler.removeCallbacks(unblankRetryShort)
    mainHandler.removeCallbacks(unblankRetryLong)
    if (!activated && wakeLock == null && !dimmed && overlay == null) return
    sensorManager?.unregisterListener(this)
    releaseProximityLock()
    unblankScreen()
    wakeLock = null
    activated = false
    near = false
    lastValue = Float.NaN
    eventCount = 0
    lastEmitAt = 0L
  }

  private fun applyNearState(isNear: Boolean) {
    Log.i(TAG, "near=$isNear value=$lastValue events=$eventCount")
    if (isNear) {
      clearKeepScreenOn()
      blankScreen()
    } else {
      unblankScreen()
    }
  }

  private fun releaseProximityLock() {
    val lock = wakeLock ?: return
    if (lock.isHeld) {
      try {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
          lock.release(PowerManager.RELEASE_FLAG_WAIT_FOR_NO_PROXIMITY)
        } else {
          lock.release()
        }
      } catch (_: Exception) {
        try {
          lock.release()
        } catch (_: Exception) {
          // ignore
        }
      }
    }
  }

  private fun clearKeepScreenOn() {
    runOnUiThread { activity ->
      activity.window?.decorView?.keepScreenOn = false
      activity.window?.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    }
  }

  private fun blankScreen() {
    mainHandler.removeCallbacks(unblankRetryShort)
    mainHandler.removeCallbacks(unblankRetryLong)
    runOnUiThread { activity ->
      val window = activity.window ?: return@runOnUiThread
      if (!dimmed) {
        val params = window.attributes
        savedBrightness = params.screenBrightness
        params.screenBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_OFF
        window.attributes = params
        dimmed = true
      }
      if (overlay != null) return@runOnUiThread

      val view = View(activity).apply {
        setBackgroundColor(Color.BLACK)
        // Exclude from a11y tree — removing mid-traversal crashes HyperOS:
        // IllegalArgumentException: parameter must be a descendant of this view
        importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
        isClickable = false
        isFocusable = false
        isFocusableInTouchMode = false
      }
      val token = window.attributes.token ?: window.decorView.windowToken
      val lp = WindowManager.LayoutParams(
        WindowManager.LayoutParams.MATCH_PARENT,
        WindowManager.LayoutParams.MATCH_PARENT,
        WindowManager.LayoutParams.TYPE_APPLICATION_PANEL,
        WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
          WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE or
          WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL or
          WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
          WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
        PixelFormat.OPAQUE
      ).apply {
        this.token = token
        gravity = Gravity.TOP or Gravity.START
        screenBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_OFF
        title = "InvestigatorProximityBlank"
      }
      try {
        activity.windowManager.addView(view, lp)
        overlay = view
      } catch (e: Exception) {
        Log.e(TAG, "overlay addView failed", e)
        try {
          val content = activity.findViewById<android.view.ViewGroup>(android.R.id.content)
          content?.addView(
            view,
            android.widget.FrameLayout.LayoutParams(
              android.view.ViewGroup.LayoutParams.MATCH_PARENT,
              android.view.ViewGroup.LayoutParams.MATCH_PARENT
            )
          )
          overlay = view
        } catch (e2: Exception) {
          Log.e(TAG, "overlay content fallback failed", e2)
        }
      }
    }
  }

  private fun removeOverlayView(activity: Activity, view: View) {
    // Hide first so a11y stops walking this node, then detach on next frame.
    try {
      view.importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
      view.visibility = View.GONE
    } catch (_: Exception) {
      // ignore
    }
    view.post {
      try {
        activity.windowManager.removeViewImmediate(view)
        return@post
      } catch (_: Exception) {
        // fall through — may have been added to content
      }
      try {
        (view.parent as? android.view.ViewGroup)?.removeView(view)
      } catch (_: Exception) {
        // ignore
      }
    }
  }

  private fun restoreBrightness(activity: Activity) {
    val window = activity.window ?: return
    if (!dimmed) return
    val params = window.attributes
    params.screenBrightness = savedBrightness
    window.attributes = params
    dimmed = false
    savedBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE
  }

  private fun unblankScreen() {
    mainHandler.removeCallbacks(unblankRetryShort)
    mainHandler.removeCallbacks(unblankRetryLong)
    runOnUiThread { activity ->
      overlay?.let { view ->
        removeOverlayView(activity, view)
      }
      overlay = null
      restoreBrightness(activity)
    }
    // After PROXIMITY_SCREEN_OFF wake, the first unblank can race the window
    // coming back — retry so we don't leave a black overlay / zero brightness.
    mainHandler.postDelayed(unblankRetryShort, 120)
    mainHandler.postDelayed(unblankRetryLong, 400)
  }

  private fun runOnUiThread(block: (Activity) -> Unit) {
    val activity = appContext.currentActivity
    if (activity == null) {
      Log.w(TAG, "currentActivity is null")
      return
    }
    if (Looper.myLooper() == Looper.getMainLooper()) {
      block(activity)
    } else {
      activity.runOnUiThread { block(activity) }
    }
  }

  private fun emitProximity(force: Boolean = false) {
    val now = System.currentTimeMillis()
    if (!force && now - lastEmitAt < 80) return
    lastEmitAt = now
    val payload = mutableMapOf<String, Any>(
      "near" to near,
      "wakeLockHeld" to (wakeLock?.isHeld == true),
      "eventCount" to eventCount,
    )
    if (!lastValue.isNaN()) {
      payload["value"] = lastValue.toDouble()
      proximitySensor?.maximumRange?.let { payload["maxRange"] = it.toDouble() }
    }
    sendEvent("onProximityChange", payload)
  }

  override fun onSensorChanged(event: SensorEvent?) {
    if (event?.sensor?.type != Sensor.TYPE_PROXIMITY) return
    val max = event.sensor.maximumRange
    val value = event.values.firstOrNull() ?: return
    eventCount++
    val firstSample = lastValue.isNaN()
    val valueChanged = firstSample || kotlin.math.abs(value - lastValue) > 0.01f
    lastValue = value

    // Xiaomi engineering mode: far≈max (often 5), near≈0 → value < max.
    val isNear = when {
      max <= 0f -> value <= 0f
      else -> value < max - 0.01f
    }

    val changed = isNear != near
    if (changed) {
      near = isNear
      applyNearState(isNear)
    }
    if (changed || firstSample || valueChanged) {
      emitProximity(force = changed || firstSample)
    } else if (eventCount <= 3) {
      // Always surface the first few events so diagnostics isn't stuck on "Listening".
      emitProximity(force = true)
    }
  }

  override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {
    // no-op
  }

  companion object {
    private const val TAG = "ProximityScreen"
  }
}
