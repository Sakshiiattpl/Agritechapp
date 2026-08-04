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

import type { MarketplaceDashboard } from '../types';

interface Props {
  dashboard: MarketplaceDashboard;
}

export default function MarketplaceHeroCard({
                                              dashboard,
                                            }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const isSmallPhone = width <= 375;

  const titleSize = isTablet ? 24 : isSmallPhone ? 20 : 22;
  const circleSize = isTablet ? 96 : isSmallPhone ? 76 : 84;

  return (
      <AppCard style={styles.card}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.badge}>
              <Ionicons
                  name='leaf'
                  size={16}
                  color='#166534'
              />
              <AppText style={styles.badgeText}>
                Marketplace
              </AppText>
            </View>

            <AppText
                style={[
                  styles.title,
                  {
                    fontSize: titleSize,
                    lineHeight: titleSize + 6,
                  },
                ]}
                numberOfLines={2}
            >
              Farmer marketplace
            </AppText>

            <AppText style={styles.subtitle}>
              Buy and sell crops directly with verified buyers and local
              traders.
            </AppText>
          </View>

          <View
              style={[
                styles.orderCircle,
                {
                  width: circleSize,
                  height: circleSize,
                  borderRadius: circleSize / 2,
                },
              ]}
          >
            <Ionicons
                name='cart'
                size={22}
                color='#FFFFFF'
            />
            <AppText style={styles.orderValue}>
              {dashboard.orders}
            </AppText>
            <AppText style={styles.orderLabel}>
              Orders
            </AppText>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons
                name='leaf-outline'
                size={18}
                color='#16A34A'
            />
            <AppText style={styles.statValue}>
              {dashboard.totalProducts}
            </AppText>
            <AppText style={styles.statLabel}>
              Products
            </AppText>
          </View>

          <View style={styles.statCard}>
            <Ionicons
                name='storefront-outline'
                size={18}
                color='#2563EB'
            />
            <AppText style={styles.statValue}>
              {dashboard.myListings}
            </AppText>
            <AppText style={styles.statLabel}>
              Listings
            </AppText>
          </View>

          <View style={styles.statCard}>
            <Ionicons
                name='people-outline'
                size={18}
                color='#7C3AED'
            />
            <AppText style={styles.statValue}>
              {dashboard.buyers}
            </AppText>
            <AppText style={styles.statLabel}>
              Buyers
            </AppText>
          </View>
        </View>
      </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: '#F0FDF4',
    marginBottom: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flex: 1,
    paddingRight: 16,
  },

  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 12,
  },

  badgeText: {
    marginLeft: 6,
    color: '#166534',
    fontWeight: '700',
    fontSize: 12,
  },

  title: {
    color: '#111827',
    fontWeight: '800',
  },

  subtitle: {
    marginTop: 8,
    color: '#4B5563',
    fontSize: 14,
    lineHeight: 20,
  },

  orderCircle: {
    backgroundColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },

  orderValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 4,
  },

  orderLabel: {
    color: '#ECFDF5',
    fontSize: 11,
    marginTop: 2,
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },

  statValue: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  statLabel: {
    marginTop: 4,
    fontSize: 12,
    color: '#6B7280',
  },
});