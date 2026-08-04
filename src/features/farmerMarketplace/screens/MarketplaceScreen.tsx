import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';
import { router } from 'expo-router';

import {
  AppRefreshContainer,
  AppSectionHeader,
  AppText,
} from '@/components/ui';

import {
  MarketplaceHeroCard,
  MarketplaceStatisticCard,
  MarketplaceCategoryCard,
  MarketplaceSearchBar,
  MarketplaceActionCard,
  ProductCard,
} from '../components';

import useMarketplace from '../hooks/useMarketplace';

import type {
  MarketplaceStatistic,
  MarketplaceCategory,
  MarketplaceAction,
  CropProduct,
} from '../types';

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
          <MarketplaceHeroCard dashboard={dashboard} />

          {/* Search */}
          <MarketplaceSearchBar
              value={search}
              onChangeText={setSearch}
          />

          {/* Statistics */}
          <AppSectionHeader title='Marketplace overview' />

          <View style={styles.grid}>
            {statistics.map((item: MarketplaceStatistic) => (
                <MarketplaceStatisticCard
                    key={item.id}
                    item={item}
                />
            ))}
          </View>

          {/* Categories */}
          <AppSectionHeader title='Categories' />

          <View style={styles.grid}>
            {categories.map((item: MarketplaceCategory) => (
                <MarketplaceCategoryCard
                    key={item.id}
                    item={item}
                    selected={selectedCategory === item.title}
                    onPress={() => setSelectedCategory(item.title)}
                />
            ))}
          </View>

          {/* Quick actions */}
          <AppSectionHeader title='Quick actions' />

          <View style={styles.grid}>
            {actions.map((item: MarketplaceAction) => (
                <MarketplaceActionCard
                    key={item.id}
                    item={item}
                    onPress={() => router.push(item.route as never)}
                />
            ))}
          </View>

          {/* Products */}
          <AppSectionHeader title='Available crops' />

          {products.length === 0 ? (
              <View style={styles.empty}>
                <AppText>No products found</AppText>
              </View>
          ) : (
              products.map((item: CropProduct) => (
                  <ProductCard
                      key={item.id}
                      item={item}
                      onPress={() =>
                          router.push({
                            pathname: '/(farmer)/marketplace/product-detail',
                            params: { id: item.id },
                          })
                      }
                  />
              ))
          )}
        </AppRefreshContainer>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  empty: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});