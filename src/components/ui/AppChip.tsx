import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

import AppText from "./AppText";

import {
  Colors,
  Radius,
  Spacing,
} from "@/theme";

interface Props {
  title: string;

  selected?: boolean;

  onPress?: () => void;

  style?: ViewStyle;
}

export default function AppChip({
  title,
  selected = false,
  onPress,
  style,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,

        {
          backgroundColor: selected
            ? Colors.primary
            : Colors.white,

          borderColor: selected
            ? Colors.primary
            : Colors.border,
        },

        style,
      ]}
    >
      <AppText
        weight="medium"
        color={
          selected
            ? Colors.white
            : Colors.textPrimary
        }
      >
        {title}
      </AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,

    paddingVertical: Spacing.sm,

    borderRadius: Radius.pill,

    borderWidth: 1,

    alignSelf: "flex-start",
  },
});