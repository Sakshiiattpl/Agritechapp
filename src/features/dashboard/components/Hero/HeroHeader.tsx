import React from "react";

import {
  View,
  StyleSheet,
  ImageBackground,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { AppText } from "@/components/ui";

import HeroActions from "./HeroActions";
import HeroForecast from "./HeroForecast";
import HeroSearchBar from "./HeroSearchBar";
import HeroWeather from "./HeroWeather";

import {
  COLORS,
  SPACING,
  RADIUS,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/theme/theme";

interface WeatherInfo {
  temperature: number;
  condition: string;
}

interface Props {
  userName: string;
  location: string;
  unreadNotifications?: number;
  weather?: WeatherInfo;
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";

  return "Good Evening";
}

export default function HeroHeader({
  userName,
  location,
  unreadNotifications = 0,
  weather,
}: Props) {
  return (
    <ImageBackground
      source={require("../../../../assets/images/placeholders/hero-farm-bg.png")}
      style={styles.container}
      imageStyle={styles.image}
    >
      {/* Dark overlay for text readability */}
      <LinearGradient
        colors={["rgba(0,0,0,0.55)", "rgba(0,0,0,0.15)", "rgba(0,0,0,0.65)"]}
        locations={[0, 0.4, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        {/* Top */}
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <AppText style={styles.greeting}>
              {getGreeting()} 👋
            </AppText>

            <AppText style={styles.name}>
              {userName}
            </AppText>

            <AppText style={styles.location}>
              📍 {location}
            </AppText>
          </View>

          <HeroActions
            notificationCount={unreadNotifications}
          />
        </View>

        {/* Weather */}
        <View style={styles.weatherSection}>
          <HeroWeather
            temperature={weather?.temperature ?? 28}
            condition={weather?.condition ?? "Partly Cloudy"}
          />
        </View>

        {/* Search */}
        <View style={styles.section}>
          <HeroSearchBar />
        </View>

        {/* Forecast */}
        <View style={styles.sectionLast}>
          <HeroForecast />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.xl,
    marginBottom: SPACING.xl,
    overflow: "hidden",
  },

  image: {
    borderRadius: RADIUS.xl,
  },

  content: {
    padding: SPACING.xl,
  },

  weatherSection: {
    marginTop: SPACING.xl,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  section: {
    marginTop: SPACING.lg,
  },

  sectionLast: {
    marginTop: SPACING.lg,
  },

  greeting: {
    color: "#E8F5E9",
    fontSize: FONT_SIZE.md,
  },

  name: {
    marginTop: SPACING.xs ?? 4,
    color: COLORS.surface,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
  },

  location: {
    marginTop: SPACING.sm ?? 6,
    color: "#F1F8E9",
    fontSize: FONT_SIZE.sm,
  },
});