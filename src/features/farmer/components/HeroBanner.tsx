import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  onPress?: () => void;
}

export default function HeroBanner({
  onPress,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        Smart Farming
      </AppText>

      <AppText style={styles.description}>
        AI powered crop recommendations,
        weather intelligence and expert
        farming support.
      </AppText>

      <AppButton
        title="Explore"
        onPress={onPress}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24,

    borderRadius: 20,

    marginBottom: 24,

    backgroundColor: "#2E7D32",
  },

  title: {
    fontSize: 26,

    fontWeight: "800",

    color: "#FFFFFF",

    marginBottom: 12,
  },

  description: {
    fontSize: 16,

    lineHeight: 24,

    color: "#E8F5E9",

    marginBottom: 20,
  },
});