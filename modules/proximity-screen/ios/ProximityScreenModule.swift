import ExpoModulesCore
import UIKit

let onProximityChange = "onProximityChange"

/**
 * iOS proximity blanking.
 *
 * `proximityStateDidChangeNotification` is unreliable on some devices (stays
 * silent after the initial sample). While activated we also poll
 * `UIDevice.proximityState` and re-assert `isProximityMonitoringEnabled`.
 *
 * System screen-off is also flaky with keep-awake / idle timer, so we blank via
 * a full-screen black window + brightness=0 (same idea as Android overlay).
 */
public class ProximityScreenModule: Module {
  private var proximityObserver: NSObjectProtocol?
  private var proximityKvo: NSKeyValueObservation?
  private var pollTimer: Timer?
  private var blankWindow: UIWindow?
  private var savedBrightness: CGFloat = UIScreen.main.brightness
  private var blanked = false
  private var forceBlanked = false
  private var activated = false
  private var savedIdleTimerDisabled: Bool?
  private var eventCount = 0
  private var pollCount = 0
  private var lastNear: Bool?

  public func definition() -> ModuleDefinition {
    Name("ProximityScreen")

    Events(onProximityChange)

    AsyncFunction("isAvailableAsync") { () -> Bool in
      return self.isSupported()
    }

    AsyncFunction("getSensorInfoAsync") { () -> [String: Any] in
      return [
        "available": self.isSupported(),
        "name": "UIDevice.proximityState",
        "vendor": "Apple",
        // iOS exposes only a boolean; advertise unit range for diagnostics parity.
        "maxRange": 1.0,
        "wakeLockSupported": true,
      ]
    }

    Function("isActivated") { () -> Bool in
      return self.activated
    }

    Function("getProximityState") { () -> Bool in
      return UIDevice.current.proximityState
    }

    AsyncFunction("setBlanked") { (blanked: Bool) in
      DispatchQueue.main.async {
        self.forceBlanked = blanked
        self.syncBlankOverlay()
      }
    }

    // Resolve only after monitoring is enabled on main (avoids race with first cover).
    AsyncFunction("activate") { (promise: Promise) in
      DispatchQueue.main.async {
        guard self.isSupportedOnMain() else {
          promise.resolve(nil)
          return
        }
        self.activateOnMain()
        promise.resolve(nil)
      }
    }

    AsyncFunction("deactivate") { (promise: Promise) in
      DispatchQueue.main.async {
        self.deactivateOnMain()
        promise.resolve(nil)
      }
    }

    OnDestroy {
      DispatchQueue.main.async {
        self.deactivateOnMain()
      }
    }
  }

  private func activateOnMain() {
    if activated { return }
    activated = true
    eventCount = 0
    pollCount = 0
    lastNear = nil

    // Keep-awake leaves idleTimerDisabled=true and can block system proximity blanking.
    savedIdleTimerDisabled = UIApplication.shared.isIdleTimerDisabled
    UIApplication.shared.isIdleTimerDisabled = false

    if proximityObserver == nil {
      proximityObserver = NotificationCenter.default.addObserver(
        forName: UIDevice.proximityStateDidChangeNotification,
        object: UIDevice.current,
        queue: .main
      ) { [weak self] _ in
        self?.handleProximitySample(fromPoll: false)
      }
    }

    // Notification can miss updates; KVO on proximityState is the other public path.
    if proximityKvo == nil {
      proximityKvo = UIDevice.current.observe(\.proximityState, options: [.new]) { [weak self] _, _ in
        DispatchQueue.main.async {
          self?.handleProximitySample(fromPoll: false)
        }
      }
    }

    UIDevice.current.isProximityMonitoringEnabled = true
    startPolling()
    handleProximitySample(fromPoll: false)
  }

  private func deactivateOnMain() {
    stopPolling()
    if let observer = proximityObserver {
      NotificationCenter.default.removeObserver(observer)
      proximityObserver = nil
    }
    proximityKvo?.invalidate()
    proximityKvo = nil
    UIDevice.current.isProximityMonitoringEnabled = false
    forceBlanked = false
    eventCount = 0
    pollCount = 0
    lastNear = nil
    hideBlankOverlay()
    if let saved = savedIdleTimerDisabled {
      UIApplication.shared.isIdleTimerDisabled = saved
      savedIdleTimerDisabled = nil
    }
    activated = false
  }

  private func startPolling() {
    stopPolling()
    // Notification alone often never fires after the first sample on older iPhones.
    let timer = Timer(timeInterval: 0.15, repeats: true) { [weak self] _ in
      self?.pollTick()
    }
    RunLoop.main.add(timer, forMode: .common)
    pollTimer = timer
  }

  private func stopPolling() {
    pollTimer?.invalidate()
    pollTimer = nil
  }

  private func pollTick() {
    guard activated else { return }
    // iOS occasionally clears this flag — keep it asserted while listening.
    if !UIDevice.current.isProximityMonitoringEnabled {
      UIDevice.current.isProximityMonitoringEnabled = true
    }
    pollCount += 1
    let near = UIDevice.current.proximityState
    let changed = lastNear.map { $0 != near } ?? true
    // Heartbeat every ~1.5s so diagnostics can show monitoring/polls even if stuck FAR.
    let heartbeat = pollCount % 10 == 0
    if changed || heartbeat {
      handleProximitySample(fromPoll: true, forceEmit: heartbeat && !changed)
    }
  }

  private func handleProximitySample(fromPoll: Bool, forceEmit: Bool = false) {
    let near = UIDevice.current.proximityState
    let changed = lastNear.map { $0 != near } ?? true
    if !changed && !forceEmit {
      syncBlankOverlay()
      return
    }

    if changed {
      lastNear = near
      eventCount += 1
    }
    syncBlankOverlay()
    // Apple has no centimetres — emit binary distance for shared diagnostics UI.
    sendEvent(onProximityChange, [
      "near": near,
      "value": near ? 0.0 : 1.0,
      "maxRange": 1.0,
      "eventCount": eventCount,
      "monitoringEnabled": UIDevice.current.isProximityMonitoringEnabled,
      "polls": pollCount,
      "fromPoll": fromPoll,
    ])
  }

  private func syncBlankOverlay() {
    let near = UIDevice.current.proximityState
    if activated && (near || forceBlanked) {
      showBlankOverlay()
    } else {
      hideBlankOverlay()
    }
  }

  private func showBlankOverlay() {
    if blankWindow != nil {
      blanked = true
      return
    }
    savedBrightness = UIScreen.main.brightness
    UIScreen.main.brightness = 0

    let scene = UIApplication.shared.connectedScenes
      .compactMap { $0 as? UIWindowScene }
      .first { $0.activationState == .foregroundActive }
      ?? UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first

    let window: UIWindow
    if let scene {
      window = UIWindow(windowScene: scene)
    } else {
      window = UIWindow(frame: UIScreen.main.bounds)
    }
    window.windowLevel = .alert + 1
    window.backgroundColor = .black
    window.isUserInteractionEnabled = true
    let root = UIViewController()
    root.view.backgroundColor = .black
    window.rootViewController = root
    window.isHidden = false
    window.makeKeyAndVisible()
    blankWindow = window
    blanked = true
  }

  private func hideBlankOverlay() {
    blankWindow?.isHidden = true
    blankWindow = nil
    if blanked {
      UIScreen.main.brightness = savedBrightness
    }
    blanked = false
  }

  private func isSupported() -> Bool {
    if Thread.isMainThread {
      return isSupportedOnMain()
    }
    return DispatchQueue.main.sync {
      self.isSupportedOnMain()
    }
  }

  private func isSupportedOnMain() -> Bool {
    let previous = UIDevice.current.isProximityMonitoringEnabled
    UIDevice.current.isProximityMonitoringEnabled = true
    let supported = UIDevice.current.isProximityMonitoringEnabled
    UIDevice.current.isProximityMonitoringEnabled = previous
    return supported
  }
}
