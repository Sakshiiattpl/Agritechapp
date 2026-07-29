import React from "react";

import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppContainer,
  AppHeader,
  AppLoader,
  AppText,
} from "@/components/ui";

import {
  AdvisoryCard,
  AlertCard,
  ForecastCard,
  HourlyForecastCard,
  WeatherActionCard,
  WeatherEmptyState,
  WeatherHeroCard,
  WeatherMetricCard,
  WeatherStatisticCard,
} from "../components";

import useWeatherAdvisory from "../hooks/useWeather";

export default function WeatherAdvisoryScreen() {
  const {
    loading,
    refreshing,
    refresh,

    currentWeather,

    statistics,

    metrics,

    hourlyForecast,

    forecast,

    advisories,

    alerts,

    actions,
  } = useWeatherAdvisory();

  if (loading) {
    return <AppLoader />;
  }

  if (!currentWeather) {
    return (
      <AppContainer>
        <AppHeader
          title="Weather Advisory"
          onBack={() => router.back()}
        />

        <WeatherEmptyState
          onRefresh={refresh}
        />
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <AppHeader
        title="Weather Advisory"
        onBack={() => router.back()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
          />
        }
      >
        <WeatherHeroCard
          weather={currentWeather}
        />

        <FlatList
          data={statistics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <WeatherStatisticCard
              item={item}
            />
          )}
          numColumns={2}
          scrollEnabled={false}
        />

        <AppText style={styles.sectionTitle}>
          Weather Metrics
        </AppText>

        <FlatList
          data={metrics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <WeatherMetricCard
              item={item}
            />
          )}
          numColumns={2}
          scrollEnabled={false}
        />

        <AppText style={styles.sectionTitle}>
          Hourly Forecast
        </AppText>

        <FlatList
          horizontal
          data={hourlyForecast}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HourlyForecastCard
              item={item}
            />
          )}
          showsHorizontalScrollIndicator={
            false
          }
        />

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

        <AppText style={styles.sectionTitle}>
          Quick Actions
        </AppText>

        {actions.map((item) => (
          <WeatherActionCard
            key={item.id}
            action={item}
            onPress={() =>
              router.push(
                "/(farmer)/weatherAdvisory/detail"
              )
            }
          />
        ))}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 14,
  },

  bottomSpace: {
    height: 30,
  },
});