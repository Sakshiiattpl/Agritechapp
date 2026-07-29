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
  HistoryCard,
  NutrientCard,
  RecommendationCard,
  SoilParameterCard,
} from "../components";

import useSoilHealth from "../hooks/useSoilHealth";

export default function SoilDetailScreen() {
  const {
    health,
    parameters,
    nutrients,
    recommendations,
    history,
  } = useSoilHealth();

  if (!health) {
    return (
      <AppContainer>
        <AppHeader
          title="Soil Details"
          onBack={() => router.back()}
        />

        <View style={styles.emptyContainer}>
          <AppText style={styles.emptyTitle}>
            No Soil Report Found
          </AppText>

          <AppText style={styles.emptySubtitle}>
            Please select a soil report to view
            complete details.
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
        title="Soil Details"
        onBack={() => router.back()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <AppText style={styles.fieldName}>
            {health.fieldName}
          </AppText>

          <AppText style={styles.score}>
            {health.healthScore}%
          </AppText>

          <AppText style={styles.status}>
            Soil Condition: {health.status}
          </AppText>
        </View>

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
          Nutrient Analysis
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
          Soil History
        </AppText>

        {history.map((item) => (
          <HistoryCard
            key={item.id}
            item={item}
          />
        ))}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: "#EAF7EA",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
  },

  fieldName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#444",
  },

  score: {
    marginTop: 12,
    fontSize: 52,
    fontWeight: "800",
    color: "#2E7D32",
  },

  status: {
    marginTop: 8,
    fontSize: 16,
    color: "#666",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 22,
    marginBottom: 14,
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