import React from "react";

import {
  Pressable,
  StyleSheet,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

import type {
  DiseaseCategory,
} from "../types";

interface Props {
  item: DiseaseCategory;

  selected: boolean;

  onPress: () => void;
}

export default function DiseaseCategoryChip({
  item,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.container,
        selected && styles.selectedContainer,
      ]}
    >
      <AppText
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {item.title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,

    paddingVertical: 10,

    borderRadius: 25,

    backgroundColor: "#F3F4F6",

    marginRight: 10,

    marginBottom: 8,
  },

  selectedContainer: {
    backgroundColor: "#43A047",
  },

  text: {
    fontSize: 14,

    fontWeight: "600",

    color: "#424242",
  },

  selectedText: {
    color: "#FFFFFF",
  },
});