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
  WeatherMetric,
} from "../types";

interface Props {
  item: WeatherMetric;
}

export default function WeatherMetricCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: `${item.color}20`,
          },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={24}
          color={item.color}
        />
      </View>

      <AppText style={styles.title}>
        {item.title}
      </AppText>

      <View style={styles.valueRow}>
        <AppText style={styles.value}>
          {item.value}
        </AppText>

        <AppText style={styles.unit}>
          {item.unit}
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 140,
    borderRadius: 18,
    padding: 18,
    margin: 6,
    justifyContent: "space-between",
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },

  valueRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 8,
  },

  value: {
    fontSize: 26,
    fontWeight: "800",
    color: "#222",
  },

  unit: {
    marginLeft: 4,
    marginBottom: 3,
    fontSize: 14,
    color: "#777",
    fontWeight: "600",
  },
});