// import { apiClient } from "@/api/client";

// import {
//   SendOTPRequest,
//   SendOTPResponse,
//   VerifyOTPRequest,
//   VerifyOTPResponse,
// } from "../types/auth.types";

// const AUTH_PREFIX = "/auth";

// export async function sendOTP(
//   payload: SendOTPRequest
// ): Promise<SendOTPResponse> {
//   const { data } = await apiClient.post(
//     `${AUTH_PREFIX}/send-otp`,
//     payload
//   );

//   return data;
// }

// export async function verifyOTP(
//   payload: VerifyOTPRequest
// ): Promise<VerifyOTPResponse> {
//   const { data } = await apiClient.post(
//     `${AUTH_PREFIX}/verify-otp`,
//     payload
//   );

//   return data;
// }

import {
  SendOTPRequest,
  VerifyOTPRequest,
} from "../types/auth.types";

export async function sendOTP(
  payload: SendOTPRequest
) {
  await new Promise((resolve) =>
    setTimeout(resolve, 1000)
  );

  return {
    success: true,
    message: "OTP sent successfully",
    otp: "123456",
  };
}

export async function verifyOTP(
  payload: VerifyOTPRequest
) {
  await new Promise((resolve) =>
    setTimeout(resolve, 1000)
  );

  if (payload.otp === "123456") {
    return {
      success: true,
      isNewUser: true,
    };
  }

  throw new Error("Invalid OTP");
}