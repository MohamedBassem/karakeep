import * as ExpoHaptics from "expo-haptics";

import { useSettings } from "./settings";

export { NotificationFeedbackType } from "expo-haptics";

// Use these instead of expo-haptics, so that they follow the user's setting.
function isEnabled() {
  return useSettings.getState().settings.settings.hapticFeedback;
}

export async function selectionAsync() {
  if (isEnabled()) {
    await ExpoHaptics.selectionAsync();
  }
}

export async function notificationAsync(
  type: ExpoHaptics.NotificationFeedbackType,
) {
  if (isEnabled()) {
    await ExpoHaptics.notificationAsync(type);
  }
}
