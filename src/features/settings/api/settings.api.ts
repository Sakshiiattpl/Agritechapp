import {
  ABOUT,
  LANGUAGES,
  SETTINGS,
  USER,
} from "../data/settings.data";

const SettingsApi = {
  async getSettings() {
    return Promise.resolve({
      user: USER,
      groups: SETTINGS,
      languages: LANGUAGES,
      about: ABOUT,
    });
  },
};

export default SettingsApi;