import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import {
  AppRefreshContainer,
  AppText,
} from '@/components/ui';

import {
  AIRecommendationCard,
  CropAdvisoryCard,
  CropCategoryChip,
  CropSearchBar,
} from '../components';

import useCropAdvisory from '../hooks/useCropAdvisory';

import type {
  CropAdvisory,
  CropCategory,
} from '../types';

export default function CropAdvisoryScreen() {
  const router = useRouter();

  const {
    categories,
    crops,
    recommendation,
    loading,
    refresh,
  } = useCropAdvisory();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCrops = useMemo(() => {
    return crops.filter((crop) => {
      const matchSearch = crop.crop
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchCategory =
          selectedCategory === 'All' ||
          crop.crop === selectedCategory;

      return matchSearch && matchCategory;
    });
  }, [search, selectedCategory, crops]);

  return (
      <AppRefreshContainer
          refreshing={loading}
          onRefresh={refresh}
          contentContainerStyle={styles.content}
      >
        {/* Hero header */}
        <View style={styles.heroCard}>
          <AppText style={styles.title}>
            Crop advisory
          </AppText>

          <AppText style={styles.subtitle}>
            Get personalized crop recommendations, disease alerts, and smart farming guidance.
          </AppText>
        </View>

        {/* Search */}
        <CropSearchBar
            value={search}
            onChangeText={setSearch}
        />

        {/* Categories */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>
            Categories
          </AppText>

          <View style={styles.categoryGrid}>
            <CropCategoryChip
                title='All'
                selected={selectedCategory === 'All'}
                onPress={() => setSelectedCategory('All')}
            />

            {categories.map((item: CropCategory) => (
                <CropCategoryChip
                    key={item.id}
                    title={item.title}
                    selected={selectedCategory === item.title}
                    onPress={() => setSelectedCategory(item.title)}
                />
            ))}
          </View>
        </View>

        {/* Crop list */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText style={styles.sectionTitle}>
              Available crops
            </AppText>

            <View style={styles.countBadge}>
              <AppText style={styles.count}>
                {filteredCrops.length}
              </AppText>
            </View>
          </View>

          {filteredCrops.length === 0 ? (
              <View style={styles.empty}>
                <AppText style={styles.emptyTitle}>
                  No crops found
                </AppText>

                <AppText style={styles.emptyText}>
                  Try changing the category or search term.
                </AppText>
              </View>
          ) : (
              filteredCrops.map((item: CropAdvisory) => (
                  <CropAdvisoryCard
                      key={item.id}
                      item={item}
                      onPress={() =>
                          router.push('/smart-guide/crop-detail')
                      }
                  />
              ))
          )}
        </View>

        {/* AI recommendation */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>
            AI recommendation
          </AppText>

          <AIRecommendationCard item={recommendation} />
        </View>
      </AppRefreshContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 40,
  },

  heroCard: {
    backgroundColor: '#F0FDF4',
    borderRadius: 24,
    padding: 22,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#DCFCE7',
  },

  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '800',
    color: '#111827',
    includeFontPadding: false,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 24,
    color: '#4B5563',
  },

  section: {
    marginTop: 28,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
    color: '#111827',
    includeFontPadding: false,
  },

  countBadge: {
    minWidth: 34,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },

  count: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16A34A',
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },

  empty: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});