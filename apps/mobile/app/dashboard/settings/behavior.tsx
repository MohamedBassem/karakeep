import {
  SettingsGroup,
  SettingsScreen,
  SettingsSeparator,
  SettingsToggleRow,
} from "@/components/settings/settings-list";
import { useTranslation } from "@/lib/i18n/hooks";
import useAppSettings from "@/lib/settings";
import { useUpdateUserSettingsOptimistic } from "@/lib/userSettings";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "@karakeep/shared-react/trpc";

export default function BehaviorSettings() {
  const api = useTRPC();
  const { settings, setSettings, isLoading } = useAppSettings();
  const { data: userSettings } = useQuery(api.users.settings.queryOptions());
  const updateUserSettings = useUpdateUserSettingsOptimistic();
  const { t } = useTranslation();

  return (
    <SettingsScreen>
      <SettingsGroup>
        <SettingsToggleRow
          disabled={!userSettings}
          label={t("settings.show_archived")}
          onValueChange={(show) =>
            updateUserSettings({
              archiveDisplayBehaviour: show ? "show" : "hide",
            })
          }
          value={userSettings?.archiveDisplayBehaviour === "show"}
        />
        <SettingsSeparator />
        <SettingsToggleRow
          disabled={isLoading}
          label={t("settings.haptic_feedback")}
          onValueChange={(hapticFeedback) =>
            setSettings({ ...settings, hapticFeedback })
          }
          value={settings.hapticFeedback}
        />
      </SettingsGroup>
    </SettingsScreen>
  );
}
