import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";

import {
  AppButton,
  AppText,
} from "@/components/ui";

import {
  OTPInput,
} from "../components";

import { useOTP } from "../hooks";

export default function OTPScreen() {
  const {
    otp,
    setOTP,
    timer,
    loading,
    error,
    verifyOTP,
    resendOTP,
    canResend,
} = useOTP();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <AppText style={styles.title}>
          OTP Verification
        </AppText>

        <AppText style={styles.subtitle}>
          Enter the 6-digit verification code sent to your mobile number.
        </AppText>

        <View style={styles.inputContainer}>
          <OTPInput
            value={otp}
            onChangeText={setOTP}
          />
        </View>

        <AppText style={styles.timer}>
          {timer > 0
            ? `Resend OTP in ${timer}s`
            : "Didn't receive the code?"}
        </AppText>

        {timer === 0 && (
          <AppText
            style={styles.resend}
            onPress={resendOTP}
          >
            Resend OTP
          </AppText>
        )}

        <AppButton
          title="Verify"
          loading={loading}
          onPress={verifyOTP}
          style={styles.button}
        />
      </View>
    </KeyboardAvoidingView>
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
    justifyContent: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
  },

  subtitle: {
    marginTop: 12,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 16,
    lineHeight: 24,
  },

  inputContainer: {
    marginTop: 40,
    marginBottom: 24,
  },

  timer: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 15,
  },

  resend: {
    marginTop: 10,
    textAlign: "center",
    color: "#16A34A",
    fontWeight: "700",
  },

  button: {
    marginTop: 40,
    height: 56,
    borderRadius: 16,
  },
});