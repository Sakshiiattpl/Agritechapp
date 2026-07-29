export interface SendOTPRequest {
  mobile: string;
}

export interface SendOTPResponse {
  success: boolean;

  message: string;

  otpSent: boolean;

  expiresIn: number;
}

export interface VerifyOTPRequest {
  mobile: string;

  otp: string;
}

export interface VerifyOTPResponse {
  success: boolean;

  token: string;

  refreshToken: string;

  isNewUser: boolean;
}

export interface LoginFormData {
  mobile: string;
}

export interface AuthUser {
  id: string;

  name: string;

  mobile: string;

  email?: string;

  role: string;

  avatar?: string;

  token: string;
}