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
  HistoryCard,
  NutrientCard,
  RecommendationCard,
  SoilActionCard,
  SoilEmptyState,
  SoilHeroCard,
  SoilParameterCard,
  SoilStatisticCard,
} from "../components";

import useSoilHealth from "../hooks/useSoilHealth";

export default function SoilHealthScreen() {
  const {
    loading,
    refreshing,
    refresh,

    health,

    statistics,

    parameters,

    nutrients,

    recommendations,

    history,

    actions,
  } = useSoilHealth();

  if (loading) {
    return <AppLoader />;
  }

  if (!health) {
    return (
      <AppContainer>
        <AppHeader
          title="Soil Health"
          onBack={() => router.back()}
        />

        <SoilEmptyState
          onRefresh={refresh}
        />
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <AppHeader
        title="Soil Health"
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
        <SoilHeroCard
          health={health}
        />

        <AppText style={styles.sectionTitle}>
          Soil Overview
        </AppText>

        <FlatList
          data={statistics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SoilStatisticCard
              item={item}
            />
          )}
          numColumns={2}
          scrollEnabled={false}
        />

        <AppText style={styles.sectionTitle}>
          Soil Parameters
        </AppText>

        {parameters.map((item) => (
          <SoilParameterCard
            key={item.id}
            item={item}
          />
        ))}

        <AppText style={styles.sectionTitle}>
          Nutrient Levels
        </AppText>

        {nutrients.map((item) => (
          <NutrientCard
            key={item.id}
            item={item}
          />
        ))}

        <AppText style={styles.sectionTitle}>
          Recommendations
        </AppText>

        {recommendations.map((item) => (
          <RecommendationCard
            key={item.id}
            item={item}
          />
        ))}

        <AppText style={styles.sectionTitle}>
          Soil Health History
        </AppText>

        {history.map((item) => (
          <HistoryCard
            key={item.id}
            item={item}
          />
        ))}

        <AppText style={styles.sectionTitle}>
          Quick Actions
        </AppText>

        {actions.map((item) => (
          <SoilActionCard
            key={item.id}
            action={item}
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