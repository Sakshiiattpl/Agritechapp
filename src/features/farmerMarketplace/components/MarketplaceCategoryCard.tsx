import React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  AppCard,
  AppText,
} from '@/components/ui';

import type { MarketplaceCategory } from '../types';

interface Props {
  item: MarketplaceCategory;
  selected: boolean;
  onPress: () => void;
}

export default function MarketplaceCategoryCard({
                                                  item,
                                                  selected,
                                                  onPress,
                                                }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const isSmallPhone = width <= 375;

  const cardWidth = isTablet ? 120 : isSmallPhone ? 92 : 104;
  const iconSize = isTablet ? 28 : 24;
  const circleSize = isTablet ? 60 : isSmallPhone ? 48 : 54;
  const titleSize = isTablet ? 14 : 13;

  return (
      <Pressable
          onPress={onPress}
          accessibilityRole='button'
          accessibilityState={{ selected }}
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressed,
          ]}
      >
        <AppCard
            style={[
              styles.card,
              {
                width: cardWidth,
              },
              selected && styles.selectedCard,
            ]}
        >
          <View
              style={[
                styles.iconContainer,
                {
                  width: circleSize,
                  height: circleSize,
                  borderRadius: circleSize / 2,
                  backgroundColor: selected
                      ? 'rgba(255,255,255,0.18)'
                      : `${item.color}18`,
                },
              ]}
          >
            <Ionicons
                name={item.icon}
                size={iconSize}
                color={selected ? '#FFFFFF' : item.color}
            />
          </View>

          <AppText
              style={[
                styles.title,
                {
                  fontSize: titleSize,
                  lineHeight: titleSize + 4,
                },
                selected && styles.selectedText,
              ]}
              numberOfLines={2}
          >
            {item.title}
          </AppText>
        </AppCard>
      </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    marginRight: 12,
  },

  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.95,
  },

  card: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 10,
    borderRadius: 20,
    minHeight: 126,
  },

  selectedCard: {
    backgroundColor: '#16A34A',
  },

  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  title: {
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },

  selectedText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});