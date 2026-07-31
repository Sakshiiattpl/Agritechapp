import React from 'react';
import {
  Image,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { AppButton, AppText } from '@/components/ui';

export default function SuccessScreen() {
  function onContinue() {
    router.replace('/(auth)/complete-profile');
  }

  return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.container}>
          <View style={styles.content}>
            <View style={styles.imageWrap}>
              <Image
                  source={require('../../../assets/images/auth/sucess.png')}
                  resizeMode='contain'
                  style={styles.image}
              />

              <View style={styles.checkCircle}>
                <AppText style={styles.check}>✓</AppText>
              </View>
            </View>

            <AppText style={styles.title}>Welcome to</AppText>

            <AppText style={styles.brand}>D ATTPL Agritech!</AppText>

            <AppText style={styles.subtitle}>
              Your account has been created successfully. You can now explore
              the app and start using all available features.
            </AppText>
          </View>

          <View style={styles.footer}>
            <AppButton
                title='Explore App'
                style={styles.button}
                onPress={onContinue}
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
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageWrap: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 36,
  },

  image: {
    width: '85%',
    height: 240,
    maxWidth: 320,
  },

  checkCircle: {
    position: 'absolute',
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },

  check: {
    fontSize: 40,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  title: {
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 30,
    color: '#374151',
    includeFontPadding: false,
  },

  brand: {
    marginTop: 6,
    textAlign: 'center',
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700',
    color: '#166534',
    includeFontPadding: false,
  },

  subtitle: {
    marginTop: 18,
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 12,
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
});