import React from "react";

import {
  Pressable,
  StyleSheet,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppText,
} from "@/components/ui";

import type {
  AIQuickAction,
} from "../types";

interface Props {
  item: AIQuickAction;
  onPress: () => void;
}

export default function AIQuickActionCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <Ionicons
        name={item.icon}
        size={26}
        color={item.color}
      />

      <AppText style={styles.title}>
        {item.title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    padding: 16,
    marginRight: 12,
    borderRadius: 18,
    backgroundColor: "#FFF",
    alignItems: "center",
  },

  title: {
    marginTop: 10,
    textAlign: "center",
    fontWeight: "600",
  },
});