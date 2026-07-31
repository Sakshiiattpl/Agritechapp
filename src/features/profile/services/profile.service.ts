import ProfileApi from "../api/profile.api";

const ProfileService = {
  getProfile() {
    return ProfileApi.getProfile();
  },
};

export default ProfileService;