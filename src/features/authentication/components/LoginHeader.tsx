import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { AppText } from '@/components/ui';

export default function LoginHeader() {
  const { width } = useWindowDimensions();

  const titleSize = width < 360 ? 26 : width < 400 ? 30 : 34;
  const subtitleSize = width < 360 ? 14 : 16;

  return (
      <View style={styles.container}>
        <AppText style={[styles.title, { fontSize: titleSize }]}>
          Welcome Back 👋
        </AppText>

        <AppText style={[styles.subtitle, { fontSize: subtitleSize }]}>
          Login to continue using ATTPL Agritech.
        </AppText>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },

  title: {
    fontWeight: '700',
    color: '#111827',
    lineHeight: 40,
  },

  subtitle: {
    marginTop: 8,
    color: '#6B7280',
    lineHeight: 22,
  },
});