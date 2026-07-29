import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  SoilHistory,
} from "../types";

interface Props {
  item: SoilHistory;
}

export default function HistoryCard({
  item,
}: Props) {
  const statusColor =
    item.status === "Excellent"
      ? "#2E7D32"
      : item.status === "Good"
      ? "#43A047"
      : item.status === "Fair"
      ? "#FB8C00"
      : "#E53935";

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <AppText style={styles.date}>
          {item.date}
        </AppText>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: `${statusColor}20`,
            },
          ]}
        >
          <AppText
            style={[
              styles.statusText,
              {
                color: statusColor,
              },
            ]}
          >
            {item.status}
          </AppText>
        </View>
      </View>

      <View style={styles.scoreRow}>
        <AppText style={styles.label}>
          Soil Score
        </AppText>

        <AppText style={styles.score}>
          {item.score}%
        </AppText>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              width: `${item.score}%`,
              backgroundColor: statusColor,
            },
          ]}
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  date: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },

  scoreRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
  },

  label: {
    fontSize: 14,
    color: "#666",
    fontWeight: "600",
  },

  score: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },

  progressBackground: {
    height: 8,
    borderRadius: 8,
    backgroundColor: "#E0E0E0",
    marginTop: 14,
    overflow: "hidden",
  },

  progress: {
    height: 8,
    borderRadius: 8,
  },
});