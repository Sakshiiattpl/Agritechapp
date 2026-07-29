import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import {
  TouchableOpacity,
} from "react-native";

import type {
  IrrigationHistory,
} from "../types";

interface Props {
  item: IrrigationHistory;
  onPress?: () => void;
}

export default function HistoryCard({
  item, onPress
}: Props) {
  const statusColor =
    item.status === "Completed"
      ? "#43A047"
      : "#E53935";

  return (

    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
    >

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

      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <AppText style={styles.label}>
            Duration
          </AppText>

          <AppText style={styles.value}>
            {item.duration}
          </AppText>
        </View>

        <View style={styles.infoBox}>
          <AppText style={styles.label}>
            Water Used
          </AppText>

          <AppText style={styles.value}>
            {item.waterUsed}
          </AppText>
        </View>
      </View>
    </AppCard>

       </TouchableOpacity>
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
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },

  infoRow: {
    flexDirection: "row",
    marginTop: 18,
  },

  infoBox: {
    flex: 1,
  },

  label: {
    fontSize: 13,
    color: "#777",
    fontWeight: "600",
  },

  value: {
    marginTop: 5,
    fontSize: 16,
    color: "#222",
    fontWeight: "700",
  },
});