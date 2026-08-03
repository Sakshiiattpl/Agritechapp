import React from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  AppCard,
  AppText,
} from '@/components/ui';

import { WeatherData } from '../types';

interface Props {
  weather: WeatherData;
}

export default function WeatherCard({
                                      weather,
                                    }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const isSmallPhone = width <= 375;

  const tempSize = isTablet ? 44 : isSmallPhone ? 32 : 38;
  const conditionSize = isTablet ? 18 : 16;
  const iconSize = isTablet ? 64 : isSmallPhone ? 48 : 56;

  return (
      <AppCard style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.textContainer}>
            <AppText
                style={[
                  styles.temp,
                  {
                    fontSize: tempSize,
                    lineHeight: tempSize + 6,
                  },
                ]}
                numberOfLines={1}
            >
              {weather.temperature}°
            </AppText>

            <AppText
                style={[
                  styles.condition,
                  {
                    fontSize: conditionSize,
                    lineHeight: conditionSize + 4,
                  },
                ]}
                numberOfLines={1}
            >
              {weather.condition}
            </AppText>

            <AppText
                style={styles.location}
                numberOfLines={1}
                ellipsizeMode='tail'
            >
              📍 {weather.location}
            </AppText>
          </View>

          <View style={styles.iconContainer}>
            <Ionicons
                name='partly-sunny'
                size={iconSize}
                color='#FB8C00'
            />
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Ionicons
                name='water-outline'
                size={18}
                color='#2563EB'
            />
            <AppText style={styles.infoText}>
              {weather.humidity}% humidity
            </AppText>
          </View>

          <View style={styles.infoItem}>
            <Ionicons
                name='speedometer-outline'
                size={18}
                color='#059669'
            />
            <AppText style={styles.infoText}>
              {weather.windSpeed} km/h
            </AppText>
          </View>

          <View style={styles.infoItem}>
            <Ionicons
                name='rainy-outline'
                size={18}
                color='#7C3AED'
            />
            <AppText style={styles.infoText}>
              {weather.rainChance}% rain
            </AppText>
          </View>
        </View>
      </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  textContainer: {
    flex: 1,
    paddingRight: 12,
  },

  temp: {
    fontWeight: '800',
    color: '#111827',
    includeFontPadding: false,
  },

  condition: {
    marginTop: 4,
    color: '#4B5563',
    fontWeight: '600',
  },

  location: {
    marginTop: 6,
    color: '#6B7280',
    fontSize: 14,
  },

  iconContainer: {
    width: 72,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E5E7EB',
    marginVertical: 18,
  },

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },

  infoItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    marginLeft: 8,
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
});