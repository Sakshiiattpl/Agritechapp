import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import { AppText } from '@/components/ui';
import CategoryItem from './CategoryItem';

import {
  COLORS,
  SPACING,
  FONT_SIZE,
  FONT_WEIGHT,
} from '@/theme/theme';

const CATEGORIES = [
  { id: '1', title: 'Crop', icon: 'leaf-outline', color: '#4CAF50', route: '/smart-guide/crop-advisory' },
  { id: '2', title: 'Weather', icon: 'partly-sunny-outline', color: '#03A9F4', route: '/weatherAdvisory' },
  { id: '3', title: 'Market', icon: 'storefront-outline', color: '#FF9800', route: '/marketplace' },
  { id: '4', title: 'AI', icon: 'sparkles-outline', color: '#8E24AA', route: '/ai' },
  { id: '5', title: 'Soil', icon: 'flask-outline', color: '#795548', route: '/soilHealth/soil-health' },
  { id: '6', title: 'Expert', icon: 'people-outline', color: '#009688', route: '/expert-consultation' },
  { id: '7', title: 'Finance', icon: 'wallet-outline', color: '#F44336', route: '/finance' },
  { id: '8', title: 'Equipment', icon: 'construct-outline', color: '#607D8B', route: '/equipment-rental' },
];

export default function CategoryGrid() {
  const router = useRouter();

  return (
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText style={styles.title}>Explore services</AppText>
          <AppText style={styles.subtitle}>
            Everything you need for farming
          </AppText>
        </View>

        <View style={styles.grid}>
          {CATEGORIES.map((item) => (
              <View key={item.id} style={styles.itemWrapper}>
                <CategoryItem
                    title={item.title}
                    icon={item.icon}
                    color={item.color}
                    onPress={() => router.push(item.route as any)}
                />
              </View>
          ))}
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.xl,
    paddingHorizontal: 16,
  },

  header: {
    marginBottom: 16,
  },

  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },

  subtitle: {
    marginTop: 4,
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },

  itemWrapper: {
    width: '25%', // Always 4 items per row
    paddingHorizontal: 6,
    marginBottom: 16,
  },
});