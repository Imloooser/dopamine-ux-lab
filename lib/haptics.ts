// Web Vibration API haptic patterns with visual+audio fallback
// Vibration API: Android Chrome only. iOS/Desktop get visual pulse fallback.

let _onFallback: ((intensity: number, pattern: string) => void) | null = null;

/** Register a visual fallback callback for devices without Vibration API */
export function onHapticFallback(cb: (intensity: number, pattern: string) => void) {
  _onFallback = cb;
}

function vibrate(pattern: number | number[], intensity: number = 1, label: string = "tap") {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Some browsers throw on vibrate — fallback
      _onFallback?.(intensity, label);
    }
  } else {
    // No Vibration API — trigger visual fallback
    _onFallback?.(intensity, label);
  }
}

export function hapticTap() { vibrate(10, 0.2, "tap"); }
export function hapticCorrect() { vibrate(20, 0.4, "correct"); }
export function hapticWrong() { vibrate([50, 30, 50, 30, 50], 0.7, "wrong"); }
export function hapticStreak() { vibrate([25, 60, 25], 0.5, "streak"); }
export function hapticBigStreak() { vibrate([20, 40, 30, 40, 50], 0.6, "big-streak"); }
export function hapticEpic() { vibrate([25, 50, 35, 50, 60, 50, 100], 0.9, "epic"); }
export function hapticSelect() { vibrate(6, 0.15, "select"); }
export function hapticSuccess() { vibrate([15, 40, 20, 40, 25], 0.5, "success"); }
export function hapticWarning() { vibrate([30, 50, 30], 0.4, "warning"); }
export function hapticHeavyImpact() { vibrate([80, 40, 80], 0.8, "heavy"); }
export function hapticDoubleTab() { vibrate([10, 30, 10], 0.3, "double-tap"); }
export function hapticHeartbeat() { vibrate([60, 100, 40, 200, 60, 100, 40], 0.6, "heartbeat"); }

export function isHapticsSupported(): boolean {
  return typeof navigator !== "undefined" && "vibrate" in navigator;
}

export function getHapticsInfo(): { supported: boolean; type: string } {
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  if (/Android/i.test(ua)) return { supported: true, type: "Android Vibration API" };
  if (/iPhone|iPad/i.test(ua)) return { supported: false, type: "iOS — no Vibration API (visual fallback active)" };
  return { supported: false, type: "Desktop — no vibration motor (visual fallback active)" };
}
