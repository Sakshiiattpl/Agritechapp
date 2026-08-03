import React from 'react';
import {
  View,
  StyleSheet,
  ImageBackground,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui';
import HeroActions from './HeroActions';
import HeroForecast from './HeroForecast';
import HeroSearchBar from './HeroSearchBar';
import HeroWeather from './HeroWeather';

import {
  COLORS,
  SPACING,
  RADIUS,
  FONT_WEIGHT,
} from '@/theme/theme';

interface WeatherInfo {
  temperature: number;
  condition: string;
}

interface Props {
  userName: string;
  location: string;
  unreadNotifications?: number;
  weather?: WeatherInfo;
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function HeroHeader({
                                     userName,
                                     location,
                                     unreadNotifications = 0,
                                     weather,
                                   }: Props) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const isSmallPhone = width <= 375;
  const isLargePhone = width >= 430;

  const heroHeight = isTablet
      ? 520
      : isSmallPhone
          ? 400
          : isLargePhone
              ? 460
              : 430;

  const horizontalPadding = isTablet ? 28 : 20;

  const greetingSize = isTablet ? 18 : isSmallPhone ? 14 : 16;
  const nameSize = isTablet ? 36 : isSmallPhone ? 24 : 30;
  const locationSize = isTablet ? 16 : 14;

  return (
      <ImageBackground
          source={require('../../../../assets/images/placeholders/hero-farm-bg.png')}
          resizeMode='cover'
          style={[styles.container, { height: heroHeight }]}
          imageStyle={styles.image}
          accessibilityRole='header'
      >
        <LinearGradient
            colors={[
              'rgba(0,0,0,0.38)',
              'rgba(0,0,0,0.18)',
              'rgba(0,0,0,0.62)',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={StyleSheet.absoluteFill}
        />

        <View
            style={[
              styles.content,
              {
                paddingTop: insets.top + (isSmallPhone ? 12 : 18),
                paddingBottom: 20,
                paddingHorizontal: horizontalPadding,
              },
            ]}
        >
          {/* Header */}
          <View style={styles.topRow}>
            <View style={styles.headerContent}>
              <AppText
                  style={[
                    styles.greeting,
                    {
                      fontSize: greetingSize,
                      lineHeight: greetingSize + 6,
                    },
                  ]}
              >
                {getGreeting()} 👋
              </AppText>

              <AppText
                  numberOfLines={1}
                  style={[
                    styles.name,
                    {
                      fontSize: nameSize,
                      lineHeight: nameSize + 6,
                    },
                  ]}
              >
                {userName}
              </AppText>

              <AppText
                  numberOfLines={1}
                  style={[
                    styles.location,
                    {
                      fontSize: locationSize,
                      lineHeight: locationSize + 5,
                    },
                  ]}
              >
                📍 {location}
              </AppText>
            </View>

            <HeroActions notificationCount={unreadNotifications} />
          </View>

          {/* Search */}
          <View style={styles.searchSection}>
            <HeroSearchBar />
          </View>

          {/* Weather Card */}
          <View style={styles.weatherCard}>
            <HeroWeather
                temperature={weather?.temperature ?? 28}
                condition={weather?.condition ?? 'Partly Cloudy'}
            />
          </View>

          {/* Forecast */}
          <View style={styles.forecastSection}>
            <HeroForecast />
          </View>
        </View>
      </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.primary,
  },

  image: {
    borderRadius: RADIUS.xl,
  },

  content: {
    flex: 1,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  headerContent: {
    flex: 1,
    paddingRight: SPACING.md,
  },

  greeting: {
    color: '#E8F5E9',
    fontWeight: FONT_WEIGHT.medium,
  },

  name: {
    marginTop: 6,
    color: COLORS.surface,
    fontWeight: FONT_WEIGHT.bold,
  },

  location: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: FONT_WEIGHT.medium,
  },

  searchSection: {
    marginTop: 20,
  },

  weatherCard: {
    marginTop: 16,
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.22)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },

  forecastSection: {
    marginTop: 16,
  },
});