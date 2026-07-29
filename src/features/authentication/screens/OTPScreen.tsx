import React from "react";

import { SafeAreaView, StyleSheet, View } from "react-native";

import { AppButton, AppHeader, AppOTPInput, AppText } from "@/components/ui";

import useOTP from "../hooks/useOTP";

export default function OTPScreen() {
  const {
    mobile,
    otp,
    setOTP,
    timer,
    loading,
    error,
    canResend,
    verifyOTP,
    resendOTP,
  } = useOTP();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <AppHeader
          title="Enter OTP"
          subtitle={`We have sent a 6 digit code to +91 ${mobile}`}
          showBackButton
        />

        <AppOTPInput value={otp} onChange={setOTP} />

        {!!error && <AppText style={styles.error}>{error}</AppText>}

        {/* 1) Countdown sits right under the OTP boxes, above the button — */}
        {!canResend && (
          <AppText style={styles.timer}>Resend OTP in {timer}s</AppText>
        )}

        <AppButton
          title="Verify OTP"
          loading={loading}
          onPress={verifyOTP}
          style={styles.verifyButton}
        />

        {/* 2) ...and the "Didn't receive OTP?" prompt sits below the button, */}
        {/* separate from the countdown, exactly like the reference. */}
        <View style={styles.resendContainer}>
          <AppText style={styles.resendPrompt}>
            Didn&apos;t receive OTP?{" "}
            <AppText
              style={[styles.resend, !canResend && styles.resendDisabled]}
              onPress={canResend ? resendOTP : undefined}
            >
              Resend OTP
            </AppText>
          </AppText>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flex: 1,
    padding: 24,
  },

  error: {
    textAlign: "center",
    color: "#D32F2F",
    marginTop: 12,
    fontSize: 14,
  },

  timer: {
    marginTop: 16,
    textAlign: "center",
    color: "#757575",
    fontSize: 14,
  },

  verifyButton: {
    marginTop: 24,
    height: 56,
    borderRadius: 16,
  },

  resendContainer: {
    alignItems: "center",
    marginTop: 20,
  },

  resendPrompt: {
    color: "#757575",
    fontSize: 14,
  },

  resend: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 14,
  },

  resendDisabled: {
    color: "#A7A7A7",
  },
});