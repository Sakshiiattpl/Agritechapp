import React from "react";

import {
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppButton,
  AppContainer,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  AdvisoryCard,
  AlertCard,
  ForecastCard,
  WeatherMetricCard,
} from "../components";

import useWeatherAdvisory from "../hooks/useWeather";

export default function WeatherDetailScreen() {
  const {
    currentWeather,
    metrics,
    forecast,
    advisories,
    alerts,
  } = useWeatherAdvisory();

  if (!currentWeather) {
    return (
      <AppContainer>
        <AppHeader
          title="Weather Details"
          onBack={() => router.back()}
        />

        <View style={styles.emptyContainer}>
          <AppText style={styles.emptyTitle}>
            Weather Data Unavailable
          </AppText>

          <AppText style={styles.emptySubtitle}>
            Unable to load detailed weather
            information. Please try again
            later.
          </AppText>

          <AppButton
            title="Go Back"
            onPress={() => router.back()}
            style={styles.button}
          />
        </View>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <AppHeader
        title="Weather Details"
        onBack={() => router.back()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <AppText style={styles.location}>
            {currentWeather.location}
          </AppText>

          <AppText style={styles.temperature}>
            {currentWeather.temperature}°
          </AppText>

          <AppText style={styles.condition}>
            {currentWeather.condition}
          </AppText>
        </View>

        <AppText style={styles.sectionTitle}>
          Weather Metrics
        </AppText>

        <View style={styles.grid}>
          {metrics.map((item) => (
            <WeatherMetricCard
              key={item.id}
              item={item}
            />
          ))}
        </View>

        <AppText style={styles.sectionTitle}>
          7-Day Forecast
        </AppText>

        {forecast.map((item) => (
          <ForecastCard
            key={item.id}
            forecast={item}
          />
        ))}

        <AppText style={styles.sectionTitle}>
          Farming Advisories
        </AppText>

        {advisories.map((item) => (
          <AdvisoryCard
            key={item.id}
            advisory={item}
          />
        ))}

        <AppText style={styles.sectionTitle}>
          Weather Alerts
        </AppText>

        {alerts.map((item) => (
          <AlertCard
            key={item.id}
            alert={item}
          />
        ))}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: "center",
    backgroundColor: "#E3F2FD",
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },

  location: {
    fontSize: 16,
    color: "#546E7A",
    fontWeight: "600",
  },

  temperature: {
    fontSize: 56,
    fontWeight: "800",
    color: "#222",
    marginTop: 10,
  },

  condition: {
    fontSize: 18,
    color: "#607D8B",
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 14,
    marginTop: 18,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },

  emptySubtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },

  button: {
    minWidth: 180,
  },

  bottomSpace: {
    height: 30,
  },
});