import React from "react";
import {
  StyleSheet,
  TextInput,
  View,
} from "react-native";

interface Props {
  value: string;
  onChangeText: (value: string) => void;
}

export default function OTPInput({
  value,
  onChangeText,
}: Props) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      keyboardType="number-pad"
      maxLength={6}
      style={styles.input}
      textAlign="center"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: 60,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: 12,
    color: "#111827",
    backgroundColor: "#F9FAFB",
  },
});