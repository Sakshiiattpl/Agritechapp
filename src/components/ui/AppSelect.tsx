import React from "react";

import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import AppText from "./AppText";

export interface AppSelectOption {
  label: string;

  value: string;
}

interface Props {
  label?: string;

  placeholder?: string;

  value?: string;

  options: AppSelectOption[];

  onPress: () => void;

  error?: string;

  disabled?: boolean;
}

export default function AppSelect({
  label,
  placeholder = "Select",
  value,
  onPress,
  error,
  disabled = false,
}: Props) {
  return (
    <View style={styles.container}>
      {!!label && (
        <AppText style={styles.label}>
          {label}
        </AppText>
      )}

      <Pressable
        disabled={disabled}
        style={[
          styles.input,
          !!error && styles.errorBorder,
        ]}
        onPress={onPress}
      >
        <AppText
          style={[
            styles.value,
            !value &&
              styles.placeholder,
          ]}
        >
          {value || placeholder}
        </AppText>

        <AppText style={styles.arrow}>
          ▼
        </AppText>
      </Pressable>

      {!!error && (
        <AppText style={styles.error}>
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      marginBottom: 18,
    },

    label: {
      marginBottom: 8,

      fontSize: 15,

      fontWeight: "600",
    },

    input: {
      height: 56,

      borderWidth: 1,

      borderColor: "#D8D8D8",

      borderRadius: 14,

      paddingHorizontal: 16,

      flexDirection: "row",

      alignItems: "center",

      justifyContent:
        "space-between",

      backgroundColor:
        "#FFFFFF",
    },

    value: {
      fontSize: 16,
    },

    placeholder: {
      color: "#999999",
    },

    arrow: {
      fontSize: 14,
    },

    errorBorder: {
      borderColor: "#E53935",
    },

    error: {
      color: "#E53935",

      marginTop: 6,

      fontSize: 13,
    },
  });