import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from "react-native";

import AppText from "./AppText";
import { Colors, Radius, Spacing, Typography } from "@/theme";

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export default function AppInput({
  label,
  error,
  containerStyle,
  style,
  ...props
}: AppInputProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <AppText
          weight="semiBold"
          size="md"
          style={styles.label}
        >
          {label}
        </AppText>
      )}

      <TextInput
        placeholderTextColor={Colors.textSecondary}
        style={[
          styles.input,
          error && styles.inputError,
          style,
        ]}
        {...props}
      />

      {error && (
        <AppText
          size="sm"
          color={Colors.error}
          style={styles.error}
        >
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  label: {
    marginBottom: Spacing.sm,
  },
  input: {
    height: 54,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.input,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.fontSize.lg,
    color: Colors.textPrimary,
    backgroundColor: Colors.surface,
  },
  inputError: {
    borderColor: Colors.error,
  },
  error: {
    marginTop: Spacing.xs,
  },
});