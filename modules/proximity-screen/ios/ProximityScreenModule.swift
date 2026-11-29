import ExpoModulesCore
import UIKit

let onProximityChange = "onProximityChange"

public class ProximityScreenModule: Module {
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
        "wakeLockSupported": true,
      ]
    }

    Function("isActivated") { () -> Bool in
      return DispatchQueue.main.sync {
        UIDevice.current.isProximityMonitoringEnabled
      }
    }

    Function("getProximityState") { () -> Bool in
      return UIDevice.current.proximityState
    }

    AsyncFunction("setBlanked") { (_: Bool) in
      // iOS blanks via system proximity monitoring; no-op overlay.
    }

    AsyncFunction("activate") {
      guard self.isSupported() else { return }
      DispatchQueue.main.async {
        NotificationCenter.default.addObserver(
          self,
          selector: #selector(self.proximityStateListener),
          name: UIDevice.proximityStateDidChangeNotification,
          object: nil
        )
        // System blanks the screen while monitoring is on and an object is near.
        UIDevice.current.isProximityMonitoringEnabled = true
        self.sendEvent(onProximityChange, [
          "near": UIDevice.current.proximityState
        ])
      }
    }

    AsyncFunction("deactivate") {
      guard self.isSupported() else { return }
      DispatchQueue.main.async {
        NotificationCenter.default.removeObserver(
          self,
          name: UIDevice.proximityStateDidChangeNotification,
          object: nil
        )
        UIDevice.current.isProximityMonitoringEnabled = false
      }
    }

    OnDestroy {
      DispatchQueue.main.async {
        NotificationCenter.default.removeObserver(
          self,
          name: UIDevice.proximityStateDidChangeNotification,
          object: nil
        )
        UIDevice.current.isProximityMonitoringEnabled = false
      }
    }
  }

  @objc
  private func proximityStateListener() {
    sendEvent(onProximityChange, [
      "near": UIDevice.current.proximityState
    ])
  }

  private func isSupported() -> Bool {
    return DispatchQueue.main.sync {
      let previous = UIDevice.current.isProximityMonitoringEnabled
      UIDevice.current.isProximityMonitoringEnabled = true
      let supported = UIDevice.current.isProximityMonitoringEnabled
      UIDevice.current.isProximityMonitoringEnabled = previous
      return supported
    }
  }
}
