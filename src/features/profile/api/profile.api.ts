import {
  ACHIEVEMENTS,
  FARM_INFO,
  PROFILE,
  PROFILE_MENU,
  PROFILE_STATS,
} from "../data/profile.data";

const ProfileApi = {
  async getProfile() {
    return Promise.resolve({
      profile: PROFILE,
      statistics: PROFILE_STATS,
      menus: PROFILE_MENU,
      achievements: ACHIEVEMENTS,
      farm: FARM_INFO,
    });
  },
};

export default ProfileApi;