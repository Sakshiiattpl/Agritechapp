import * as ProfileAPI from "../api/profile.api";

import {
  CompleteProfileRequest,
} from "../types/profile.types";

class ProfileService {
  completeProfile(
    payload: CompleteProfileRequest
  ) {
    return ProfileAPI.completeProfile(
      payload
    );
  }
}

export default new ProfileService();