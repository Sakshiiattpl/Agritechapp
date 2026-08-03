import React from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '@/components/ui';

interface Props {
  userName: string;
  location: string;
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function DashboardHeader({
                                          userName,
                                          location,
                                        }: Props) {
  const { width } = useWindowDimensions();

  const isSmallPhone = width <= 360;
  const isTablet = width >= 768;

  const nameFont = isTablet ? 32 : isSmallPhone ? 24 : 28;
  const avatarSize = isTablet ? 60 : 52;

  return (
      <View style={styles.container}>
        <View style={styles.leftSection}>
          <AppText style={styles.welcome}>
            {getGreeting()} 👋
          </AppText>

          <AppText
              style={[
                styles.name,
                {
                  fontSize: nameFont,
                  lineHeight: nameFont + 6,
                },
              ]}
              numberOfLines={1}
              ellipsizeMode='tail'
          >
            {userName}
          </AppText>

          <View style={styles.locationRow}>
            <Ionicons
                name='location'
                size={14}
                color='#43A047'
            />

            <AppText
                style={styles.location}
                numberOfLines={1}
                ellipsizeMode='tail'
            >
              {location}
            </AppText>
          </View>
        </View>

        <View
            style={[
              styles.avatar,
              {
                width: avatarSize,
                height: avatarSize,
                borderRadius: avatarSize / 2,
              },
            ]}
        >
          <Ionicons
              name='person'
              size={avatarSize * 0.48}
              color='#FFFFFF'
          />
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    width: '100%',
  },

  leftSection: {
    flex: 1,
    paddingRight: 16,
  },

  welcome: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '500',
  },

  name: {
    marginTop: 4,
    color: '#111827',
    fontWeight: '800',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  location: {
    marginLeft: 6,
    color: '#6B7280',
    fontSize: 14,
    flex: 1,
  },

  avatar: {
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
});