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

export default function CropFilter({
  title,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable
      style={[
        styles.container,

        selected &&
          styles.selected,
      ]}
      onPress={onPress}
    >
      <AppText
        style={[
          styles.text,

          selected &&
            styles.selectedText,
        ]}
      >
        {title}
      </AppText>
    </Pressable>
  );
}

const styles =
  StyleSheet.create({
    container: {
      paddingHorizontal: 18,

      paddingVertical: 10,

      borderRadius: 24,

      backgroundColor:
        "#F1F1F1",

      marginRight: 10,

      marginBottom: 10,
    },

    selected: {
      backgroundColor:
        "#2E7D32",
    },

    text: {
      fontWeight: "600",
    },

    selectedText: {
      color: "#FFFFFF",
    },
  });