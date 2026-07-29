import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

import { Colors, Radius, Spacing } from "@/theme";

import AppText from "./AppText";

interface Props {
  label: string;

  variant?:
    | "primary"
    | "success"
    | "warning"
    | "error"
    | "info"
    | "gray";

  size?: "small" | "medium" | "large";

  style?: ViewStyle;
}

const badgeColors = {
  primary: Colors.primary,
  success: "#2E7D32",
  warning: "#F9A825",
  error: "#D32F2F",
  info: "#1976D2",
  gray: "#757575",
};

export default function AppBadge({
  label,
  variant = "primary",
  size = "medium",
  style,
}: Props) {
  const color = badgeColors[variant];

  return (
    <View
      style={[
        styles.container,
        styles[size],
        {
          backgroundColor: `${color}20`,
          borderColor: color,
        },
        style,
      ]}
    >
      <AppText
        style={{
          color,
          fontSize: size === "small" ? 11 : size === "large" ? 15 : 13,
          fontWeight: "600",
        }}
      >
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: Radius.pill,
    justifyContent: "center",
    alignItems: "center",
  },

  small: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },

  medium: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
  },

  large: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 8,
  },
});