import React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui';
import { Colors, Radius, Spacing } from '@/theme';

interface Props {
  title: string;
  selected?: boolean;
  onPress?: () => void;
}

export default function CropCategoryChip({
                                           title,
                                           selected = false,
                                           onPress,
                                         }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const itemWidth = isTablet ? '31%' : '48%';

  return (
      <View style={[styles.wrapper, { width: itemWidth }]}>
        <Pressable
            onPress={onPress}
            accessibilityRole='button'
            accessibilityState={{ selected }}
            style={({ pressed }) => [
              styles.container,
              selected && styles.selected,
              pressed && styles.pressed,
            ]}
        >
          <View
              style={[
                styles.iconContainer,
                selected && styles.selectedIconContainer,
              ]}
          >
            <Ionicons
                name='leaf-outline'
                size={18}
                color={selected ? '#FFFFFF' : Colors.primary}
            />
          </View>

          <AppText
              style={[
                styles.text,
                selected && styles.selectedText,
              ]}
              numberOfLines={1}
          >
            {title}
          </AppText>
        </Pressable>
      </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 56,
  },

  selected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },

  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  selectedIconContainer: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },

  text: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },

  selectedText: {
    color: '#FFFFFF',
  },
});