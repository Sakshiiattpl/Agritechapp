import React from "react";

import {
  Pressable,
  StyleSheet,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

import type {
  AISuggestion,
} from "../types";

interface Props {
  item: AISuggestion;
  onPress: () => void;
}

export default function AISuggestionChip({
  item,
  onPress,
}: Props) {
  return (
    <Pressable
      style={styles.chip}
      onPress={onPress}
    >
      <AppText>
        {item.title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: "#E8F5E9",
  },
});