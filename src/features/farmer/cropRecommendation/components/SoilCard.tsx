import React from "react";

import {
  Pressable,
  StyleSheet,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  title: string;

  selected: boolean;

  onPress: () => void;
}

export default function SoilCard({
  title,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard
        style={[
          styles.card,

          selected &&
            styles.selected,
        ]}
      >
        <AppText
          style={[
            styles.title,

            selected &&
              styles.selectedText,
          ]}
        >
          {title}
        </AppText>
      </AppCard>
    </Pressable>
  );
}

const styles =
  StyleSheet.create({
    card: {
      paddingVertical: 18,

      borderRadius: 16,

      alignItems: "center",

      marginBottom: 14,
    },

    selected: {
      backgroundColor:
        "#2E7D32",
    },

    title: {
      fontWeight: "700",
    },

    selectedText: {
      color: "#FFFFFF",
    },
  });