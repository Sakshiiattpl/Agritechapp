import React from "react";

import {
  FlatList,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppGrid,
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  ExpertCard,
  ExpertStatCard,
  SpecializationChip,
} from "../components";

import useExpertConsultation from "../hooks/useExpertConsultation";

export default function ExpertConsultationScreen() {
  const {
    refreshing,
    refresh,

    statistics,

    categories,

    experts,

    selectedCategory,
    setSelectedCategory,
  } = useExpertConsultation();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Expert Consultation"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppText style={styles.heading}>
          Dashboard
        </AppText>

        <AppGrid>
          {statistics.map((item) => (
            <ExpertStatCard
              key={item.id}
              item={item}
            />
          ))}
        </AppGrid>

        <AppText style={styles.heading}>
          Specializations
        </AppText>

        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <SpecializationChip
              title={item.title}
              selected={
                selectedCategory === item.title
              }
              onPress={() =>
                setSelectedCategory(item.title)
              }
            />
          )}
        />

        <AppText style={styles.heading}>
          Available Experts
        </AppText>

        {experts.map((expert) => (
          <ExpertCard
            key={expert.id}
            expert={expert}
            onPress={() =>
              router.push({
                pathname:
                  "/(farmer)/expert-consultation/expert-detail",
                params: {
                  id: expert.id,
                },
              })
            }
          />
        ))}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 14,
  },
});