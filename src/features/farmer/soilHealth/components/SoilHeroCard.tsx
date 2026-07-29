import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  SoilHealth,
} from "../types";

interface Props {
  health: SoilHealth;
}

export default function SoilHeroCard({
  health,
}: Props) {
  const statusColor =
    health.status === "Excellent"
      ? "#2E7D32"
      : health.status === "Good"
      ? "#43A047"
      : health.status === "Fair"
      ? "#FB8C00"
      : "#E53935";

  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <AppText style={styles.title}>
            🌱 Soil Health
          </AppText>

          <AppText style={styles.field}>
            {health.fieldName}
          </AppText>

          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: statusColor,
                },
              ]}
            />

            <AppText
              style={[
                styles.status,
                {
                  color: statusColor,
                },
              ]}
            >
              {health.status}
            </AppText>
          </View>

          <AppText style={styles.updated}>
            Last Updated: {health.lastUpdated}
          </AppText>
        </View>

        <View
          style={[
            styles.scoreCircle,
            {
              backgroundColor: statusColor,
            },
          ]}
        >
          <Ionicons
            name="leaf"
            size={24}
            color="#FFF"
          />

          <AppText style={styles.score}>
            {health.healthScore}%
          </AppText>

          <AppText style={styles.scoreLabel}>
            Score
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#EAF7EA",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flex: 1,
    marginRight: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },

  field: {
    fontSize: 16,
    color: "#555",
    marginTop: 6,
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },

  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },

  status: {
    fontSize: 15,
    fontWeight: "700",
  },

  updated: {
    marginTop: 12,
    fontSize: 13,
    color: "#777",
  },

  scoreCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    justifyContent: "center",
    alignItems: "center",
  },

  score: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 4,
  },

  scoreLabel: {
    color: "#FFF",
    fontSize: 12,
    marginTop: 2,
  },
});