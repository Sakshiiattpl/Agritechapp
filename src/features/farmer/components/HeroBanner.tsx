import React from 'react';
import {
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  AppButton,
  AppCard,
  AppText,
} from '@/components/ui';

interface Props {
  onPress?: () => void;
}

export default function HeroBanner({
                                     onPress,
                                   }: Props) {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const isSmallPhone = width <= 375;

  const titleSize = isTablet ? 30 : isSmallPhone ? 22 : 26;
  const descriptionSize = isTablet ? 17 : 15;

  return (
      <AppCard
          style={styles.card}
          accessible
          // accessibilityRole='summary'
      >
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons
                name='leaf'
                size={22}
                color='#FFFFFF'
            />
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
            Smart farming
          </AppText>
        </View>

        <AppText
            style={[
              styles.description,
              {
                fontSize: descriptionSize,
                lineHeight: descriptionSize + 8,
              },
            ]}
        >
          AI-powered crop recommendations, weather intelligence, and expert
          farming support to help improve productivity and reduce risk.
        </AppText>

        <View style={styles.buttonContainer}>
          <AppButton
              title='Explore'
              onPress={onPress}
          />
        </View>
      </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 22,
    borderRadius: 24,
    marginBottom: 24,
    backgroundColor: '#2E7D32',
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  title: {
    flex: 1,
    color: '#FFFFFF',
    fontWeight: '800',
  },

  description: {
    color: '#E8F5E9',
    marginBottom: 20,
  },

  buttonContainer: {
    alignSelf: 'flex-start',
    width: '100%',
  },
});