// Web Vibration API haptic patterns
function vibrate(pattern: number | number[]) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(pattern);
  }
}

export function hapticCorrect() { vibrate(15); }
export function hapticWrong() { vibrate([40, 30, 40, 30, 40]); }
export function hapticStreak() { vibrate([20, 50, 20]); }
export function hapticBigStreak() { vibrate([15, 30, 25, 30, 40]); }
export function hapticEpic() { vibrate([20, 40, 30, 40, 50, 40, 80]); }
export function hapticTap() { vibrate(8); }

export function isHapticsSupported(): boolean {
  return typeof navigator !== "undefined" && "vibrate" in navigator;
}
