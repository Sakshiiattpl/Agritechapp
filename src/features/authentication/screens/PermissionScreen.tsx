import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton, AppText } from '@/components/ui';
import { PermissionCard } from '../components';
import usePermissions from '../hooks/usePermissions';

export default function PermissionsScreen() {
  const {
    permissions,
    loading,
    error,
    grantedCount,
    totalCount,
    allRequiredGranted,
    requestPermission,
    requestAllPermissions,
    continueToDashboard,
  } = usePermissions();

  return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.container}>
          <ScrollView
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}
          >
            <AppText style={styles.title}>App Permissions</AppText>

            <AppText style={styles.subtitle}>
              Enable these permissions to get the best experience. Required
              permissions must be allowed to continue.
            </AppText>

            <AppText style={styles.counter}>
              {grantedCount}/{totalCount} granted
            </AppText>

            {!!error && (
                <AppText style={styles.error}>{error}</AppText>
            )}

            {permissions.map((item) => (
                <PermissionCard
                    key={item.key}
                    title={item.title}
                    description={item.description}
                    icon={item.icon}
                    selected={item.granted}
                    onPress={() => requestPermission(item.key)}
                />
            ))}

            <View style={styles.bottomSpacing} />
          </ScrollView>

          <View style={styles.footer}>
            <AppButton
                title='Allow All'
                loading={loading}
                onPress={requestAllPermissions}
                style={styles.allowAllButton}
            />

            <AppButton
                title='Continue'
                disabled={!allRequiredGranted}
                onPress={continueToDashboard}
                style={styles.button}
            />
          </View>
        </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 140,
  },

  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    color: '#111827',
    includeFontPadding: false,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6B7280',
    marginBottom: 16,
  },

  counter: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#16A34A',
    marginBottom: 20,
  },

  error: {
    color: '#DC2626',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 16,
  },

  bottomSpacing: {
    height: 20,
  },

  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#F3F4F6',
    gap: 12,
  },

  allowAllButton: {
    height: 52,
    borderRadius: 16,
    backgroundColor: '#111827',
  },

  button: {
    height: 56,
    borderRadius: 16,
  },
});