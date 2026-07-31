import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  Image,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AppButton, AppText } from '@/components/ui';
import useCompleteProfile from '../hooks/useCompleteProfile';

export default function CompleteProfileScreen() {
  const { items, loading, onEditItem, onComplete } =
      useCompleteProfile();

  return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.container}>
          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.content}
          >
            <View style={styles.avatarWrap}>
              <Image
                  source={require('../../../assets/images/auth/profile.png')}
                  style={styles.avatar}
                  resizeMode='cover'
              />

              <Pressable style={styles.editBadge}>
                <Ionicons
                    name='camera'
                    size={16}
                    color='#FFFFFF'
                />
              </Pressable>
            </View>

            <AppText style={styles.title}>
              Let's set up your profile
            </AppText>

            <AppText style={styles.subtitle}>
              Complete your profile to get a personalized experience and access
              all app features.
            </AppText>

            <View style={styles.list}>
              {items.map((item) => (
                  <Pressable
                      key={item.id}
                      style={styles.row}
                      onPress={() => onEditItem(item.route)}
                  >
                    <View style={styles.rowLeft}>
                      <View style={styles.checkCircle}>
                        <Ionicons
                            name='checkmark'
                            size={14}
                            color='#FFFFFF'
                        />
                      </View>

                      <AppText style={styles.rowLabel}>
                        {item.label}
                      </AppText>
                    </View>

                    <Ionicons
                        name='chevron-forward'
                        size={18}
                        color='#9CA3AF'
                    />
                  </Pressable>
              ))}
            </View>

            <View style={styles.bottomSpacing} />
          </ScrollView>

          <View style={styles.footer}>
            <AppButton
                title='Complete'
                loading={loading}
                onPress={onComplete}
                style={styles.button}
            />

            <AppText style={styles.footerCaption}>
              You can update your profile later in settings
            </AppText>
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
    alignItems: 'center',
  },

  avatarWrap: {
    marginTop: 8,
    marginBottom: 24,
  },

  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#F3F4F6',
  },

  editBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },

  title: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700',
    textAlign: 'center',
    color: '#111827',
    includeFontPadding: false,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: 12,
  },

  list: {
    width: '100%',
    marginTop: 32,
  },

  row: {
    minHeight: 64,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 18,
    marginBottom: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  rowLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#111827',
    flexShrink: 1,
  },

  bottomSpacing: {
    height: 20,
  },

  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#F3F4F6',
  },

  button: {
    height: 56,
    borderRadius: 16,
  },

  footerCaption: {
    marginTop: 12,
    fontSize: 13,
    lineHeight: 18,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});