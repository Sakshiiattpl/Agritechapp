import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import {
  Colors,
  Radius,
  Spacing,
} from "@/theme";

import type {
  AIRecommendation,
} from "../types";

interface Props {
  item: AIRecommendation;
}

export default function AIRecommendationCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <Ionicons
          name={item.icon}
          size={22}
          color={Colors.primary}
        />

        <AppText style={styles.title}>
          {item.title}
        </AppText>
      </View>

      <AppText style={styles.description}>
        {item.description}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F3F9F1",
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginVertical: Spacing.lg,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
});