import React from "react";

import {
  StyleSheet,
} from "react-native";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  onPress?: () => void;
}

export default function AISuggestionCard({
  onPress,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        🤖 AI Farming Assistant
      </AppText>

      <AppText style={styles.description}>
        Ask questions about crops,
        fertilizers, diseases,
        irrigation and government
        schemes.
      </AppText>

      <AppButton
        title="Ask AI"
        onPress={onPress}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 22,
    borderRadius: 20,
    marginVertical: 20,
    backgroundColor: "#F3F9F1",
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
});