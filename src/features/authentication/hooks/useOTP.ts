import { useEffect, useState } from "react";

import { router, useLocalSearchParams } from "expo-router";

import AuthService from "../services/auth.service";

export default function useOTP() {
  const { mobile } = useLocalSearchParams<{
    mobile: string;
  }>();

  const [otp, setOTP] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [timer, setTimer] =
    useState(60);

  const [error, setError] =
    useState("");

  const canResend = timer === 0;

  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  async function verifyOTP() {
    if (otp.length !== 6) {
      setError("Please enter a valid OTP.");

      return;
    }

    try {
      setLoading(true);

      setError("");

      const response =
        await AuthService.verifyOTP({
          mobile,
          otp,
        });

      if (response.isNewUser) {
        router.replace(
          "/(auth)/auth-register"
        );

        return;
      }

      router.replace("/");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ??
          "Invalid OTP."
      );
    } finally {
      setLoading(false);
    }
  }

  async function resendOTP() {
    if (!canResend) return;

    try {
      setLoading(true);

      await AuthService.sendOTP({
        mobile,
      });

      setTimer(60);

      setOTP("");

      setError("");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ??
          "Unable to resend OTP."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (otp.length === 6) {
      verifyOTP();
    }
  }, [otp]);

  return {
    mobile,

    otp,

    setOTP,

    timer,

    loading,

    error,

    canResend,

    verifyOTP,

    resendOTP,
  };
}