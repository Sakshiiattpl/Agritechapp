import React from "react";

import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppGrid,
  AppRefreshContainer,
  AppSectionHeader,
  AppText,
} from "@/components/ui";

import {
  MarketplaceHeroCard,
  MarketplaceStatisticCard,
  MarketplaceCategoryCard,
  MarketplaceSearchBar,
  MarketplaceActionCard,
  ProductCard,
} from "../components";

import useMarketplace from "../hooks/useMarketplace";

import type {
  MarketplaceStatistic,
  MarketplaceCategory,
  MarketplaceAction,
  CropProduct,
} from "../types";

export default function MarketplaceScreen() {
  const {
    refreshing,
    refresh,

    dashboard,

    statistics,
    categories,
    actions,

    products,

    search,
    setSearch,

    selectedCategory,
    setSelectedCategory,
  } = useMarketplace();

  if (!dashboard) {
    return (
      <SafeAreaView style={styles.container} />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        {/* Hero */}

        <MarketplaceHeroCard
          dashboard={dashboard}
        />

        {/* Search */}

        <MarketplaceSearchBar
          value={search}
          onChangeText={setSearch}
        />

        {/* Statistics */}

        <AppSectionHeader
          title="Marketplace Overview"
        />

        <AppGrid>
          {statistics.map(
            (
              item: MarketplaceStatistic
            ) => (
              <MarketplaceStatisticCard
                key={item.id}
                item={item}
              />
            )
          )}
        </AppGrid>

        {/* Categories */}

        <AppSectionHeader
          title="Categories"
        />

        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={
            false
          }
          renderItem={({ item }) => (
            <MarketplaceCategoryCard
              item={item}
              selected={
                selectedCategory ===
                item.title
              }
              onPress={() =>
                setSelectedCategory(
                  item.title
                )
              }
            />
          )}
        />

        {/* Quick Actions */}

        <AppSectionHeader
          title="Quick Actions"
        />

        <FlatList
          horizontal
          data={actions}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={
            false
          }
          renderItem={({ item }) => (
            <MarketplaceActionCard
              item={item}
              onPress={() =>
                router.push(
                  item.route as never
                )
              }
            />
          )}
        />

        {/* Products */}

        <AppSectionHeader
          title="Available Crops"
        />

        {products.length === 0 ? (
          <View style={styles.empty}>
            <AppText>
              No Products Found
            </AppText>
          </View>
        ) : (
          products.map(
            (
              item: CropProduct
            ) => (
              <ProductCard
                key={item.id}
                item={item}
                onPress={() =>
                  router.push({
                    pathname:
                      "/(farmer)/marketplace/product-detail",
                    params: {
                      id: item.id,
                    },
                  })
                }
              />
            )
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

  empty: {
    height: 140,
    justifyContent: "center",
    alignItems: "center",
  },
});