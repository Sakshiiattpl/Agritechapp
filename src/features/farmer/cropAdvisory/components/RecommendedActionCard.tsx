import React from "react";

import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppCard, AppText } from "@/components/ui";

interface Props {
  actions: string[];
}

export default function RecommendedActionCard({ actions }: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>Recommended Action</AppText>

      {actions.map((action, index) => (
        <View key={index} style={styles.row}>
          <Ionicons name="checkmark-circle" size={18} color="#2E7D32" />
          <AppText style={styles.actionText}>{action}</AppText>
        </View>
      ))}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  actionText: {
    fontSize: 14,
    flex: 1,
  },
});
