import React from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  AppCard,
  AppText,
} from '@/components/ui';

import {
  Colors,
  Radius,
  Spacing,
} from '@/theme';

import type { AIRecommendation } from '../types';

interface Props {
  item: AIRecommendation;
}

export default function AIRecommendationCard({
                                               item,
                                             }: Props) {
  return (
      <AppCard style={styles.card}>
        {/* Top badge */}
        <View style={styles.badge}>
          <Ionicons
              name='sparkles'
              size={14}
              color='#166534'
          />
          <AppText style={styles.badgeText}>
            AI Recommendation
          </AppText>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons
                name={item.icon}
                size={24}
                color={Colors.primary}
            />
          </View>

          <View style={styles.titleContainer}>
            <AppText
                style={styles.title}
                numberOfLines={2}
            >
              {item.title}
            </AppText>

            <AppText style={styles.subtitle}>
              Personalized farming insight
            </AppText>
          </View>
        </View>

        {/* Description */}
        <AppText style={styles.description}>
          {item.description}
        </AppText>

        {/* Bottom CTA */}
        <View style={styles.footer}>
          <View style={styles.priorityBadge}>
            <Ionicons
                name='flash'
                size={14}
                color='#EA580C'
            />
            <AppText style={styles.priorityText}>
              Recommended action
            </AppText>
          </View>

          <Ionicons
              name='arrow-forward-circle'
              size={22}
              color={Colors.primary}
          />
        </View>
      </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F0FDF4',
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: '#DCFCE7',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },

  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
  },

  badgeText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '700',
    color: '#166534',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  titleContainer: {
    flex: 1,
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 26,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },

  description: {
    marginTop: 18,
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textSecondary,
  },

  footer: {
    marginTop: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  priorityText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '600',
    color: '#C2410C',
  },
});