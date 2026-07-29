import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

import type {
  AIMessage,
} from "../types";

interface Props {
  item: AIMessage;
}

export default function AIChatBubble({
  item,
}: Props) {
  const user =
    item.sender === "user";

  return (
    <View
      style={[
        styles.container,
        user
          ? styles.right
          : styles.left,
      ]}
    >
      <View
        style={[
          styles.bubble,
          user
            ? styles.userBubble
            : styles.aiBubble,
        ]}
      >
        <AppText
          style={[
            styles.message,
            user && styles.userText,
          ]}
        >
          {item.message}
        </AppText>

        <AppText style={styles.time}>
          {item.time}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },

  left: {
    alignItems: "flex-start",
  },

  right: {
    alignItems: "flex-end",
  },

  bubble: {
    maxWidth: "80%",
    padding: 14,
    borderRadius: 18,
  },

  aiBubble: {
    backgroundColor: "#ECEFF1",
  },

  userBubble: {
    backgroundColor: "#2E7D32",
  },

  message: {
    fontSize: 15,
  },

  userText: {
    color: "#FFF",
  },

  time: {
    marginTop: 8,
    fontSize: 11,
    color: "#777",
  },
});