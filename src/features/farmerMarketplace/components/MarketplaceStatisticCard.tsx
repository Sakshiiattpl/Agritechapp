import React from 'react';
import {
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  AppCard,
  AppText,
} from '@/components/ui';

import type { MarketplaceStatistic } from '../types';

interface Props {
  item: MarketplaceStatistic;
}

export default function MarketplaceStatisticCard({
                                                   item,
                                                 }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const cardWidth = isTablet ? '31%' : '48%';

  return (
      <View style={[styles.wrapper, { width: cardWidth }]}>
        <AppCard style={styles.card}>
          <View
              style={[
                styles.iconContainer,
                {
                  backgroundColor: `${item.color}15`,
                },
              ]}
          >
            <Ionicons
                name={item.icon}
                size={26}
                color={item.color}
            />
          </View>

          <AppText
              style={styles.value}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
          >
            {item.value}
          </AppText>

          <AppText
              style={styles.title}
              numberOfLines={2}
          >
            {item.title}
          </AppText>

          <View
              style={[
                styles.accent,
                {
                  backgroundColor: item.color,
                },
              ]}
          />
        </AppCard>
      </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },

  card: {
    minHeight: 160,
    borderRadius: 22,
    padding: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  value: {
    marginTop: 18,
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '800',
    color: '#111827',
    includeFontPadding: false,
  },

  title: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#6B7280',
  },

  accent: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 4,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
});