import React from "react";

import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppButton, AppText } from "@/components/ui";

import { PhoneInput } from "../components";

import useRegisterPhone from "../hooks/useRegisterPhone";

export default function RegisterPhoneScreen() {
  const { mobile, setMobile, loading, error, onContinue } = useRegisterPhone();

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <AppText style={styles.title}>Create Account</AppText>
          <AppText style={styles.subtitle}>
            Enter your mobile number to get started
          </AppText>

          <PhoneInput value={mobile} onChangeText={setMobile} />

          {!!error && <AppText style={styles.error}>{error}</AppText>}

          <View style={styles.secureRow}>
            <Ionicons name="lock-closed" size={14} color="#6B7280" />
            <AppText style={styles.secureText}>
              Your data is 100% secure with us
            </AppText>
          </View>

          {/* Reference AUTH-009 shows a hand-holding-phone illustration here.
              Drop the actual asset in and update the require path below. */}
          <Image
            source={require("../../../assets/images/auth/register-phone.png")}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        <View style={styles.footer}>
          <AppButton
            title="Continue"
            loading={loading}
            onPress={onContinue}
            style={styles.button}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  flex: {
    flex: 1,
    justifyContent: "space-between",
  },

  content: {
    padding: 24,
    paddingTop: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },

  error: {
    marginTop: 8,
    color: "#DC2626",
    fontSize: 13,
  },

  secureRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    gap: 6,
  },

  secureText: {
    fontSize: 13,
    color: "#6B7280",
  },

  illustration: {
    width: "100%",
    height: 260,
    marginTop: 32,
    alignSelf: "center",
  },

  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },

  button: {
    height: 56,
    borderRadius: 16,
  },
});