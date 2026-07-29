import React from "react";

import {
  StyleSheet,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  HourlyForecast,
} from "../types";

interface Props {
  item: HourlyForecast;
}

export default function HourlyForecastCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.time}>
        {item.time}
      </AppText>

      <Ionicons
        name={item.icon}
        size={36}
        color="#1E88E5"
        style={styles.icon}
      />

      <AppText style={styles.temperature}>
        {item.temperature}°
      </AppText>

      <AppText style={styles.condition}>
        {item.condition}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 14,
  },

  time: {
    fontSize: 14,
    fontWeight: "700",
    color: "#444",
  },

  icon: {
    marginVertical: 14,
  },

  temperature: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },

  condition: {
    marginTop: 8,
    fontSize: 12,
    textAlign: "center",
    color: "#666",
    lineHeight: 18,
  },
});