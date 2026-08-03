import React from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '@/components/ui';
import {
  COLORS,
  FONT_SIZE,
  FONT_WEIGHT,
} from '@/theme/theme';

interface Props {
  temperature: number;
  condition: string;
}

export default function HeroWeather({
                                      temperature,
                                      condition,
                                    }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const isSmallPhone = width <= 375;

  const tempFont = isTablet ? 64 : isSmallPhone ? 48 : 56;
  const iconSize = isTablet ? 56 : isSmallPhone ? 42 : 48;
  const cloudSize = isTablet ? 46 : isSmallPhone ? 34 : 40;

  return (
      <View style={styles.row}>
        <View style={styles.textContainer}>
          <AppText
              style={[
                styles.temp,
                {
                  fontSize: tempFont,
                  lineHeight: tempFont + 8,
                },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
          >
            {temperature}°
          </AppText>

          <AppText
              style={styles.condition}
              numberOfLines={2}
          >
            {condition}
          </AppText>
        </View>

        <View style={styles.iconWrap}>
          <View style={styles.glow} />

          <Ionicons
              name='sunny'
              size={iconSize}
              color='#FFD54F'
              style={styles.sunIcon}
          />

          <Ionicons
              name='cloud'
              size={cloudSize}
              color='#FFFFFF'
              style={styles.cloudIcon}
          />
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    minHeight: 96,
  },

  textContainer: {
    flex: 1,
    paddingRight: 12,
  },

  temp: {
    color: COLORS.surface,
    fontWeight: FONT_WEIGHT.bold,
    includeFontPadding: false,
    textAlignVertical: 'center',
    flexShrink: 0,
  },

  condition: {
    color: 'rgba(255,255,255,0.88)',
    marginTop: 6,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    fontWeight: FONT_WEIGHT.medium,
  },

  iconWrap: {
    width: 88,
    height: 88,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },

  glow: {
    position: 'absolute',
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255,213,79,0.22)',
  },

  sunIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  cloudIcon: {
    position: 'absolute',
    bottom: 10,
    left: 6,
    opacity: 0.95,
  },
});