import { useState } from "react";

import { router } from "expo-router";

import AuthService from "../services/auth.service";

export default function useLogin() {
  const [mobile, setMobile] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function continueLogin() {
    setError("");

    if (
      mobile.length !== 10
    ) {
      setError(
        "Enter valid mobile number."
      );

      return;
    }

    try {
      setLoading(true);

      await AuthService.sendOTP({
        mobile,
      });

      router.push({
        pathname: "/(auth)/otp",

        params: {
          mobile,
        },
      });
    } catch (err: any) {
      setError(
        err?.response?.data?.message ??
          "Unable to send OTP."
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    mobile,

    setMobile,

    loading,

    error,

    continueLogin,
  };
}