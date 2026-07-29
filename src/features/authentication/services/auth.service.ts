import * as AuthAPI from "../api/auth.api";

import {
  SendOTPRequest,
  VerifyOTPRequest,
} from "../types/auth.types";

class AuthService {
  sendOTP(payload: SendOTPRequest) {
    return AuthAPI.sendOTP(payload);
  }

  verifyOTP(payload: VerifyOTPRequest) {
    return AuthAPI.verifyOTP(payload);
  }
}

export default new AuthService();