import React from "react";

import { View, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";

import { WeatherInfo } from "../types";
import { COLORS, SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT } from "@/theme/theme";

interface Props {
  weather: WeatherInfo;
}

export default function WeatherCard({ weather }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View>
          <AppText style={styles.temp}>{weather.temperature}°C</AppText>
          <AppText style={styles.condition}>{weather.condition}</AppText>

          <View style={styles.aqiBadge}>
            <Ionicons name="leaf" size={12} color={COLORS.primaryLight} />
            <AppText style={styles.aqiText}>
              Air Quality {weather.airQuality}
            </AppText>
          </View>
        </View>

        <Ionicons
          name={(weather.icon as any) ?? "partly-sunny"}
          size={64}
          color={COLORS.surface}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.weatherBlue,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  temp: {
    fontSize: FONT_SIZE.hero,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.surface,
  },
  condition: {
    marginTop: 2,
    fontSize: FONT_SIZE.md,
    color: COLORS.surface,
  },
  aqiBadge: {
    marginTop: SPACING.sm + 2,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.25)",
    alignSelf: "flex-start",
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  aqiText: {
    marginLeft: 4,
    fontSize: FONT_SIZE.sm,
    color: COLORS.surface,
    fontWeight: FONT_WEIGHT.medium,
  },
});