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
  IrrigationActionCard,
  IrrigationEmptyState,
  IrrigationHeroCard,
  IrrigationStatisticCard,
  RecommendationCard,
  WaterLevelCard,
} from "../components";

import useIrrigationPlanner from "../hooks/useIrrigationPlanner";

export default function IrrigationPlannerScreen() {
  const {
    loading,
    refreshing,
    refresh,

    plan,

    statistics,

    waterLevels,

    recommendations,

    history,

    actions,
  } = useIrrigationPlanner();


  if (loading) {
    return <AppLoader />;
  }


  if (!plan) {
    return (
      <AppContainer>
        <AppHeader
          title="Irrigation Planner"
          onBack={() => router.back()}
        />

        <IrrigationEmptyState
          onRefresh={refresh}
        />
      </AppContainer>
    );
  }


  return (
    <AppContainer>
      <AppHeader
        title="Irrigation Planner"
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

        <IrrigationHeroCard
          plan={plan}
        />


        <AppText style={styles.sectionTitle}>
          Water Statistics
        </AppText>


        <FlatList
          data={statistics}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <IrrigationStatisticCard
              item={item}
            />
          )}
        />


        <AppText style={styles.sectionTitle}>
          Water Monitoring
        </AppText>


        {waterLevels.map((item) => (
          <WaterLevelCard
            key={item.id}
            item={item}
          />
        ))}


        <AppText style={styles.sectionTitle}>
          Smart Recommendations
        </AppText>


        {recommendations.map((item) => (
          <RecommendationCard
            key={item.id}
            item={item}
          />
        ))}


        <AppText style={styles.sectionTitle}>
          Irrigation History
        </AppText>


        {history.map((item) => (
  <HistoryCard
    key={item.id}
    item={item}
    onPress={() => {
      router.push({
        pathname: "/(farmer)/irrigationPlanner/[id]",
        params: {
          id: item.id,
        },
      });
    }}
  />
))}


        <AppText style={styles.sectionTitle}>
          Quick Actions
        </AppText>


        {actions.map((item) => (
          <IrrigationActionCard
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