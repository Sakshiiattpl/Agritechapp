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
  WeatherForecast,
} from "../types";

interface Props {
  forecast: WeatherForecast;
}

export default function ForecastCard({
  forecast,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.left}>
        <AppText style={styles.day}>
          {forecast.day}
        </AppText>

        <AppText style={styles.date}>
          {forecast.date}
        </AppText>
      </View>

      <View style={styles.center}>
        <Ionicons
          name={forecast.icon}
          size={30}
          color="#1976D2"
        />

        <AppText style={styles.condition}>
          {forecast.condition}
        </AppText>
      </View>

      <View style={styles.right}>
        <AppText style={styles.temperature}>
          {forecast.maxTemp}° / {forecast.minTemp}°
        </AppText>

        <View style={styles.rainContainer}>
          <Ionicons
            name="rainy"
            size={16}
            color="#1E88E5"
          />

          <AppText style={styles.rainText}>
            {forecast.chanceOfRain}%
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  left: {
    flex: 1,
  },

  day: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
  },

  date: {
    marginTop: 4,
    fontSize: 13,
    color: "#777",
  },

  center: {
    alignItems: "center",
    flex: 1,
  },

  condition: {
    marginTop: 6,
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },

  right: {
    alignItems: "flex-end",
    flex: 1,
  },

  temperature: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  rainContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  rainText: {
    marginLeft: 4,
    fontSize: 13,
    color: "#1E88E5",
    fontWeight: "600",
  },
});