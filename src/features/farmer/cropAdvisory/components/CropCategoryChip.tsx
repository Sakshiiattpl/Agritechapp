import React from "react";

import {
  Pressable,
  StyleSheet,
} from "react-native";

import { AppText } from "@/components/ui";
import { Colors, Radius, Spacing } from "@/theme";

interface Props {
  title: string;
  selected?: boolean;
  onPress?: () => void;
}

export default function CropCategoryChip({
  title,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.container,
        selected && styles.selected,
      ]}
    >
      <AppText
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    borderRadius: Radius.pill,
    backgroundColor: "#EEEEEE",
    marginRight: 10,
  },

  selected: {
    backgroundColor: Colors.primary,
  },

  text: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  selectedText: {
    color: Colors.white,
  },
});