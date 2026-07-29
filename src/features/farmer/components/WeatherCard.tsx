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

import {
  WeatherData,
} from "../types";

interface Props {
  weather: WeatherData;
}

export default function WeatherCard({
  weather,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View>
          <AppText style={styles.temp}>
            {weather.temperature}°
          </AppText>

          <AppText style={styles.condition}>
            {weather.condition}
          </AppText>

          <AppText>
            {weather.location}
          </AppText>
        </View>

        <Ionicons
          name="partly-sunny"
          size={60}
          color="#FB8C00"
        />
      </View>

      <View style={styles.info}>
        <AppText>
          💧 {weather.humidity}%
        </AppText>

        <AppText>
          🌬 {weather.windSpeed} km/h
        </AppText>

        <AppText>
          🌧 {weather.rainChance}%
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,

    padding: 20,

    marginBottom: 24,
  },

  row: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  temp: {
    fontSize: 36,

    fontWeight: "800",
  },

  condition: {
    fontSize: 18,

    marginBottom: 4,

    color: "#666",
  },

  info: {
    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 20,
  },
});