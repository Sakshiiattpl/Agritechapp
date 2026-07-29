import React from "react";

import {
  FlatList,
  ScrollView,
  StyleSheet,
} from "react-native";

import {
  AppEmptyState,
  AppInput,
  AppRefreshContainer,
  AppScreen,
  AppSection,
  AppSkeleton,
} from "@/components/ui";

import {
  CropCard,
  CropFilter,
  RecommendationCard,
} from "../components";

import {
  SEASONS,
  SOIL_TYPES,
} from "../data/cropRecommendation.data";

import useCropRecommendation from "../hooks/useCropRecommendation";

export default function CropRecommendationScreen() {
  const {
    recommendations,
    loading,
    selectedSeason,
    selectedSoil,
    setSeason,
    setSoil,
    refresh,
  } = useCropRecommendation();

  if (loading && recommendations.length === 0) {
    return (
      <AppScreen>
        <AppSkeleton height={60} />

        <AppSkeleton
          height={170}
          style={styles.space}
        />

        <AppSkeleton
          height={130}
          style={styles.space}
        />

        <AppSkeleton
          height={130}
          style={styles.space}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <AppRefreshContainer
        refreshing={loading}
        onRefresh={refresh}
      >
        <AppInput
  placeholder="Search crops..."
/>

        <AppSection title="Season">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
          >
            {SEASONS.map((item) => (
              <CropFilter
                key={item.id}
                title={item.name}
                selected={
                  selectedSeason ===
                  item.name
                }
                onPress={() =>
                  setSeason(item.name)
                }
              />
            ))}
          </ScrollView>
        </AppSection>

        <AppSection title="Soil Type">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
          >
            {SOIL_TYPES.map((item) => (
              <CropFilter
                key={item.id}
                title={item.name}
                selected={
                  selectedSoil ===
                  item.name
                }
                onPress={() =>
                  setSoil(item.name)
                }
              />
            ))}
          </ScrollView>
        </AppSection>

        <RecommendationCard
          crop="Wheat"
          reason="Based on your soil type, season and weather forecast, Wheat is the best crop for maximum productivity."
        />

        <AppSection title="Recommended Crops">
          {recommendations.length ===
          0 ? (
            <AppEmptyState
              icon="leaf"
              title="No Recommendations"
              description="Recommendations will appear after selecting filters."
            />
          ) : (
            <FlatList
              data={recommendations}
              scrollEnabled={false}
              keyExtractor={(item) =>
                item.id
              }
              renderItem={({ item }) => (
                <CropCard
                  item={item}
                />
              )}
            />
          )}
        </AppSection>
      </AppRefreshContainer>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  space: {
    marginTop: 20,
  },
});