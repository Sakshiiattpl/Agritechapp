import React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui';

import type { AISuggestion } from '../types';

interface Props {
  item: AISuggestion;
  onPress: () => void;
}

export default function AISuggestionChip({
                                           item,
                                           onPress,
                                         }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const cardWidth = isTablet ? '31%' : '48%';

  return (
      <View style={[styles.wrapper, { width: cardWidth }]}>
        <Pressable
            onPress={onPress}
            accessibilityRole='button'
            style={({ pressed }) => [
              styles.card,
              pressed && styles.pressed,
            ]}
        >
          <View style={styles.iconContainer}>
            <Ionicons
                name='sparkles'
                size={18}
                color='#16A34A'
            />
          </View>

          <AppText
              style={styles.title}
              numberOfLines={2}
          >
            {item.title}
          </AppText>

          <Ionicons
              name='arrow-forward'
              size={16}
              color='#9CA3AF'
          />
        </Pressable>
      </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    minHeight: 92,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'space-between',
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },

  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
});