import React from "react";

import {
  Pressable,
  StyleSheet,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  AIConversation,
} from "../types";

interface Props {
  item: AIConversation;
  onPress: () => void;
}

export default function AIConversationCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <AppText style={styles.title}>
          {item.title}
        </AppText>

        <AppText style={styles.message}>
          {item.lastMessage}
        </AppText>

        <AppText style={styles.date}>
          {item.date}
        </AppText>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },

  title: {
    fontWeight: "700",
    fontSize: 16,
  },

  message: {
    marginTop: 8,
    color: "#666",
  },

  date: {
    marginTop: 10,
    color: "#999",
    fontSize: 12,
  },
});