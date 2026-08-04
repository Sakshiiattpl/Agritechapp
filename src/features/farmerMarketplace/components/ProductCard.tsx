import React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  Image,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppCard, AppText } from '@/components/ui';
import type { CropProduct } from '../types';

interface Props {
  item: CropProduct;
  onPress: () => void;
}

export default function ProductCard({
                                      item,
                                      onPress,
                                    }: Props) {
  const { width } = useWindowDimensions();

  const isSmallPhone = width <= 375;
  const imageSize = isSmallPhone ? 96 : 108;

  return (
      <Pressable
          onPress={onPress}
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressed,
          ]}
      >
        <AppCard style={styles.card}>
          <Image
              source={{
                uri:
                    item.image ||
                    'https://via.placeholder.com/120',
              }}
              style={[
                styles.image,
                {
                  width: imageSize,
                  height: imageSize,
                },
              ]}
              resizeMode='cover'
          />

          <View style={styles.content}>
            <View style={styles.headerRow}>
              <AppText
                  style={styles.title}
                  numberOfLines={2}
                  ellipsizeMode='tail'
              >
                {item.name}
              </AppText>

              {item.verified && (
                  <Ionicons
                      name='checkmark-circle'
                      color='#16A34A'
                      size={18}
                      style={styles.verifiedIcon}
                  />
              )}
            </View>

            <View style={styles.metaRow}>
              <Ionicons
                  name='location-outline'
                  size={14}
                  color='#6B7280'
              />
              <AppText
                  style={styles.metaText}
                  numberOfLines={1}
              >
                {item.location}
              </AppText>
            </View>

            <View style={styles.metaRow}>
              <Ionicons
                  name='person-outline'
                  size={14}
                  color='#6B7280'
              />
              <AppText
                  style={styles.metaText}
                  numberOfLines={1}
              >
                {item.farmer}
              </AppText>
            </View>

            <View style={styles.bottomRow}>
              <AppText
                  style={styles.price}
                  numberOfLines={1}
              >
                ₹{item.price}/{item.unit}
              </AppText>

              <View style={styles.rating}>
                <Ionicons
                    name='star'
                    size={14}
                    color='#F59E0B'
                />
                <AppText style={styles.ratingText}>
                  {item.rating}
                </AppText>
              </View>
            </View>
          </View>
        </AppCard>
      </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    marginBottom: 16,
  },

  pressed: {
    opacity: 0.96,
    transform: [{ scale: 0.99 }],
  },

  card: {
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: 20,
  },

  image: {
    backgroundColor: '#F3F4F6',
  },

  content: {
    flex: 1,
    padding: 14,
    justifyContent: 'space-between',
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 22,
  },

  verifiedIcon: {
    marginLeft: 8,
    marginTop: 2,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  metaText: {
    marginLeft: 6,
    color: '#6B7280',
    fontSize: 14,
    flex: 1,
  },

  bottomRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    fontWeight: '800',
    color: '#16A34A',
    fontSize: 16,
    flex: 1,
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },

  ratingText: {
    marginLeft: 4,
    fontWeight: '600',
    color: '#374151',
  },
});