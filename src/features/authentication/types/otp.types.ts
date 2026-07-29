export interface VerifyOTPForm {
  mobile: string;

  otp: string;
}

export interface OTPState {
  otp: string;

  loading: boolean;

  error?: string;

  timer: number;

  canResend: boolean;
}