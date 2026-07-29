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
  CurrentWeather,
} from "../types";

interface Props {
  weather: CurrentWeather;
}

export default function WeatherHeroCard({
  weather,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.left}>
          <AppText style={styles.location}>
            {weather.location}
          </AppText>

          <AppText style={styles.temperature}>
            {weather.temperature}°
          </AppText>

          <AppText style={styles.condition}>
            {weather.condition}
          </AppText>
        </View>

        <View style={styles.iconContainer}>
          <Ionicons
            name={weather.icon}
            size={60}
            color="#FFC107"
          />
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.metrics}>
        <View style={styles.metric}>
          <Ionicons
            name="water"
            size={18}
            color="#1E88E5"
          />

          <AppText style={styles.metricValue}>
            {weather.humidity}%
          </AppText>

          <AppText style={styles.metricLabel}>
            Humidity
          </AppText>
        </View>

        <View style={styles.metric}>
          <Ionicons
            name="speedometer"
            size={18}
            color="#43A047"
          />

          <AppText style={styles.metricValue}>
            {weather.windSpeed}
          </AppText>

          <AppText style={styles.metricLabel}>
            km/h
          </AppText>
        </View>

        <View style={styles.metric}>
          <Ionicons
            name="rainy"
            size={18}
            color="#5E35B1"
          />

          <AppText style={styles.metricValue}>
            {weather.rainfall}%
          </AppText>

          <AppText style={styles.metricLabel}>
            Rain
          </AppText>
        </View>

        <View style={styles.metric}>
          <Ionicons
            name="sunny"
            size={18}
            color="#FB8C00"
          />

          <AppText style={styles.metricValue}>
            {weather.uvIndex}
          </AppText>

          <AppText style={styles.metricLabel}>
            UV Index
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flex: 1,
  },

  location: {
    fontSize: 16,
    color: "#546E7A",
    fontWeight: "600",
  },

  temperature: {
    fontSize: 48,
    fontWeight: "800",
    color: "#222",
    marginTop: 8,
  },

  condition: {
    fontSize: 18,
    color: "#607D8B",
    marginTop: 4,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  divider: {
    height: 1,
    backgroundColor: "#CFD8DC",
    marginVertical: 20,
  },

  metrics: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  metric: {
    flex: 1,
    alignItems: "center",
  },

  metricValue: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },

  metricLabel: {
    marginTop: 4,
    fontSize: 12,
    color: "#78909C",
  },
});