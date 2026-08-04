import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  AppButton,
  AppCard,
  AppText,
} from '@/components/ui';

import {
  Colors,
  Radius,
  Spacing,
} from '@/theme';

import type { CropAdvisory } from '../types';

interface Props {
  item: CropAdvisory;
  onPress?: () => void;
}

export default function CropAdvisoryCard({
                                           item,
                                           onPress,
                                         }: Props) {
  return (
      <Pressable
          onPress={onPress}
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressed,
          ]}
      >
        <AppCard style={styles.card}>
          {/* Hero image */}
          <View style={styles.imageContainer}>
            <Image
                source={
                  item.image
                      ? { uri: item.image }
                      : require('../../../../assets/images/placeholders/crop.png')
                }
                style={styles.image}
                resizeMode='cover'
            />

            {/* Floating crop badge */}
            <View style={styles.cropBadge}>
              <Ionicons
                  name='leaf'
                  size={14}
                  color='#FFFFFF'
              />
              <AppText style={styles.cropBadgeText}>
                {item.crop}
              </AppText>
            </View>
          </View>

          {/* Content */}
          <View style={styles.content}>
            <AppText
                style={styles.title}
                numberOfLines={2}
            >
              {item.title}
            </AppText>

            <AppText
                style={styles.description}
                numberOfLines={3}
            >
              {item.description}
            </AppText>

            {/* Meta chips */}
            <View style={styles.chipRow}>
              <View style={styles.chip}>
                <Ionicons
                    name='sunny-outline'
                    size={14}
                    color={Colors.primary}
                />
                <AppText style={styles.chipText}>
                  {item.season}
                </AppText>
              </View>

              <View style={styles.chip}>
                <Ionicons
                    name='water-outline'
                    size={14}
                    color={Colors.primary}
                />
                <AppText style={styles.chipText}>
                  {item.soil}
                </AppText>
              </View>
            </View>

            {/* Sowing section */}
            <View style={styles.sowingBox}>
              <Ionicons
                  name='calendar-outline'
                  size={18}
                  color={Colors.primary}
              />
              <View style={styles.sowingContent}>
                <AppText style={styles.sowingLabel}>
                  Best sowing period
                </AppText>
                <AppText style={styles.sowingValue}>
                  {item.sowing}
                </AppText>
              </View>
            </View>

            {/* CTA */}
            <AppButton
                title='View advisory'
                onPress={onPress}
                style={styles.button}
            />
          </View>
        </AppCard>
      </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    marginBottom: Spacing.lg,
  },

  pressed: {
    transform: [{ scale: 0.99 }],
    opacity: 0.96,
  },

  card: {
    borderRadius: 24,
    overflow: 'hidden',
    padding: 0,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },

  imageContainer: {
    position: 'relative',
  },

  image: {
    width: '100%',
    height: 190,
    backgroundColor: '#E8F5E9',
  },

  cropBadge: {
    position: 'absolute',
    left: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(22,163,74,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.pill,
  },

  cropBadgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 6,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '800',
    color: '#111827',
  },

  description: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textSecondary,
  },

  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 18,
    marginBottom: 18,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 10,
    marginBottom: 10,
  },

  chipText: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },

  sowingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },

  sowingContent: {
    marginLeft: 12,
    flex: 1,
  },

  sowingLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  sowingValue: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },

  button: {
    borderRadius: 16,
    paddingVertical: 14,
  },
});