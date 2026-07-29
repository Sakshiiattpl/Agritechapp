import React from "react";

import {
  View,
  TextInput,
  StyleSheet,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

interface Props {
  value: string;

  onChangeText: (
    text: string
  ) => void;

  error?: string;
}

export default function PhoneNumberInput({
  value,
  onChangeText,
  error,
}: Props) {
  return (
    <View style={styles.container}>
      <AppText style={styles.label}>
        Mobile Number
      </AppText>

      <View style={styles.inputContainer}>
        <View style={styles.countryCode}>
          <AppText style={styles.code}>
            🇮🇳 +91
          </AppText>
        </View>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          keyboardType="number-pad"
          maxLength={10}
          placeholder="9876543210"
          placeholderTextColor="#999"
          style={styles.input}
        />
      </View>

      {!!error && (
        <AppText style={styles.error}>
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DADADA",
    borderRadius: 14,
    height: 58,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
  },

  countryCode: {
    width: 90,
    justifyContent: "center",
    alignItems: "center",
    borderRightWidth: 1,
    borderRightColor: "#EEEEEE",
    height: "100%",
    backgroundColor: "#F8F8F8",
  },

  code: {
    fontWeight: "700",
    fontSize: 15,
  },

  input: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 16,
    fontSize: 18,
    color: "#222",
  },

  error: {
    marginTop: 8,
    color: "#D32F2F",
    fontSize: 13,
  },
});