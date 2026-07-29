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
  IrrigationPlan,
} from "../types";

interface Props {
  plan: IrrigationPlan;
}

export default function IrrigationHeroCard({
  plan,
}: Props) {
  const statusColor =
    plan.status === "Scheduled"
      ? "#1E88E5"
      : plan.status === "Running"
      ? "#43A047"
      : plan.status === "Completed"
      ? "#2E7D32"
      : "#E53935";

  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.content}>
          <AppText style={styles.title}>
            💧 Irrigation Planner
          </AppText>

          <AppText style={styles.crop}>
            {plan.crop} • {plan.fieldName}
          </AppText>

          <AppText style={styles.type}>
            {plan.irrigationType}
          </AppText>

          <View style={styles.infoRow}>
            <Ionicons
              name="calendar"
              size={16}
              color="#555"
            />

            <AppText style={styles.info}>
              {plan.nextIrrigationDate}
            </AppText>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="time"
              size={16}
              color="#555"
            />

            <AppText style={styles.info}>
              {plan.nextIrrigationTime}
            </AppText>
          </View>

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
              {plan.status}
            </AppText>
          </View>
        </View>

        <View style={styles.waterCircle}>
          <Ionicons
            name="water"
            size={28}
            color="#FFF"
          />

          <AppText style={styles.waterValue}>
            {plan.waterRequired}
          </AppText>

          <AppText style={styles.waterLabel}>
            Required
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
    backgroundColor: "#E3F2FD",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginRight: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },

  crop: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "700",
    color: "#444",
  },

  type: {
    marginTop: 4,
    fontSize: 14,
    color: "#666",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  info: {
    marginLeft: 8,
    fontSize: 14,
    color: "#555",
  },

  statusBadge: {
    alignSelf: "flex-start",
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },

  waterCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#1E88E5",
    justifyContent: "center",
    alignItems: "center",
  },

  waterValue: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "800",
    marginTop: 4,
  },

  waterLabel: {
    color: "#FFF",
    fontSize: 11,
    marginTop: 2,
  },
});