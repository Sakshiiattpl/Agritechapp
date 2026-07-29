import React from "react";

import {
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from "react-native";

import AppText from "./AppText";

import {
  Colors,
  Radius,
  Shadows,
  Spacing,
} from "@/theme";

type Variant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "success";
interface Props {
  title: string;

  onPress?: () => void;

  loading?: boolean;

  disabled?: boolean;

  variant?: Variant;

  style?: ViewStyle;
}
export default function AppButton({
  title,

  onPress,

  loading = false,

  disabled = false,

  variant = "primary",

  style,
}: Props) {
  const backgroundColor = (() => {
    switch (variant) {
      case "secondary":
        return Colors.secondary;

      case "danger":
        return Colors.error;

      case "success":
        return Colors.success;

      case "outline":
        return Colors.white;

      default:
        return Colors.primary;
    }
  })();

  const borderColor =
    variant === "outline"
      ? Colors.primary
      : backgroundColor;

  const textColor =
    variant === "outline"
      ? Colors.primary
      : Colors.white;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,

        Shadows.md,

        {
          backgroundColor,

          borderColor,

          opacity: disabled ? 0.5 : 1,
        },

        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <AppText
          color={textColor}
          size="lg"
          weight="semiBold"
        >
          {title}
        </AppText>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,

    justifyContent: "center",

    alignItems: "center",

    borderRadius: Radius.button,

    borderWidth: 1,

    paddingHorizontal: Spacing.xl,
  },
});