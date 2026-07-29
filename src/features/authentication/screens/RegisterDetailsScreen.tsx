import React from "react";

import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import { AppButton, AppText } from "@/components/ui";

import useRegisterDetails from "../hooks/useRegisterDetails";

export default function RegisterDetailsScreen() {
  const {
    fullName,
    setFullName,
    email,
    setEmail,
    state,
    setState,
    district,
    setDistrict,
    loading,
    error,
    onContinue,
  } = useRegisterDetails();

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <AppText style={styles.title}>Tell Us About You</AppText>
          <AppText style={styles.subtitle}>Please enter your details</AppText>

          <Field
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Ramesh Kumar"
          />

          <Field
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="ramesh@gmail.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Field
            label="State"
            value={state}
            onChangeText={setState}
            placeholder="Madhya Pradesh"
          />

          <Field
            label="District"
            value={district}
            onChangeText={setDistrict}
            placeholder="Indore"
          />

          {!!error && <AppText style={styles.error}>{error}</AppText>}
        </ScrollView>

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

// Small local field component — swap this for your shared `AppInput`
// from "@/components/ui" if one already exists with this label+input shape.
function Field(props: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "sentences" | "words";
}) {
  return (
    <View style={styles.field}>
      <AppText style={styles.label}>{props.label}</AppText>
      <TextInput
        value={props.value}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        placeholderTextColor="#9CA3AF"
        keyboardType={props.keyboardType}
        autoCapitalize={props.autoCapitalize}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  flex: {
    flex: 1,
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
    marginBottom: 24,
  },

  field: {
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "600",
    marginBottom: 6,
  },

  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#111827",
  },

  error: {
    marginTop: 4,
    color: "#DC2626",
    fontSize: 13,
  },

  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 8,
  },

  button: {
    height: 56,
    borderRadius: 16,
  },
});