import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import {
  AppGrid,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  DashboardHeader,
  HeroBanner,
  WeatherCard,
  FarmHealthScoreCard,
  AISuggestionCard,
  QuickActionCard,
  MarketPriceCard,
  TodaysTipCard,
} from "../components";

import useFarmerDashboard from "../hooks/useFarmerDashboard";
import type { QuickAction } from "../types";
import type { MarketPrice } from "../types";

export default function FarmerDashboardScreen() {
  const router = useRouter();

  const {
    profile,
    weather,
    farmHealthScore,
    todaysTip,
    marketPrices,
    quickActions,
    loading,
    refresh,
  } = useFarmerDashboard();

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={loading}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <DashboardHeader
          userName={profile?.name ?? "Farmer"}
          location={profile?.location ?? "India"}
        />

        <HeroBanner />

        {weather && (
          <WeatherCard weather={weather} />
        )}

        {farmHealthScore && (
          <FarmHealthScoreCard
            data={farmHealthScore}
          />
        )}

        <AISuggestionCard
          onPress={() =>
            router.push("/ai-assistant" as any)
          }
        />

        <AppText style={styles.sectionTitle}>
          Quick Access
        </AppText>

        <AppGrid>
          {quickActions.map((item: QuickAction) => (
            <QuickActionCard
              key={item.id}
              item={item}
              onPress={() =>
                router.push(item.route as any)
              }
            />
          ))}
        </AppGrid>

        <AppText style={styles.sectionTitle}>
          Market Prices
        </AppText>

       {marketPrices.map((item: MarketPrice) => (
  <MarketPriceCard
    key={item.crop}
    item={item}
  />
))}

        {todaysTip && (
          <TodaysTipCard
            data={todaysTip}
          />
        )}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 14,
  },
});