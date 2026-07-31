import React from "react";

import {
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
  SchemeCard,
  SchemeCategory,
  SchemeStatCard,
} from "../components";

import useGovernmentSchemes from "../hooks/useGovernmentSchemes";

import type {
  GovernmentScheme,
  SchemeStatistic,
} from "../types";

export default function GovernmentSchemesScreen() {
  const {
    refreshing,
    refresh,

    statistics,

    categories,

    schemes,

    selectedCategory,
    setSelectedCategory,
  } = useGovernmentSchemes();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Government Schemes"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppText style={styles.heading}>
          Overview
        </AppText>

        <AppGrid>
          {statistics.map(
            (item: SchemeStatistic) => (
              <SchemeStatCard
                key={item.id}
                item={item}
              />
            )
          )}
        </AppGrid>

        <AppText style={styles.heading}>
          Categories
        </AppText>

        <SchemeCategory
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />

        <AppText style={styles.heading}>
          Available Schemes
        </AppText>

        {schemes.map(
          (item: GovernmentScheme) => (
            <SchemeCard
              key={item.id}
              item={item}
              onPress={() =>
                router.push({
                  pathname:
                    "/(farmer)/government-schemes/detail",
                  params: {
                    id: item.id,
                  },
                })
              }
            />
          )
        )}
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