import SettingsApi from "../api/settings.api";

const SettingsService = {
  getSettings() {
    return SettingsApi.getSettings();
  },
};

export default SettingsService;