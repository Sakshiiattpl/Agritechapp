import React from "react";

import {
  Pressable,
  StyleSheet,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

interface Props {
  title: string;

  selected: boolean;

  onPress: () => void;
}

export default function TaskFilterChip({
  title,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable
      style={[
        styles.container,
        selected && styles.selectedContainer,
      ]}
      onPress={onPress}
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
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: "#F4F4F4",
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },

  selectedContainer: {
    backgroundColor: "#2E7D32",
    borderColor: "#2E7D32",
  },

  text: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },

  selectedText: {
    color: "#FFF",
  },
});