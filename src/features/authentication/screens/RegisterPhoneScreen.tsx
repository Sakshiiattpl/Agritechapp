import React from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AppButton, AppText } from '@/components/ui';
import { PhoneInput } from '../components';
import useRegisterPhone from '../hooks/useRegisterPhone';

export default function RegisterPhoneScreen() {
  const { mobile, setMobile, loading, error, onContinue } = useRegisterPhone();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const imageHeight = Math.min(height * 0.32, 260);

  return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
              <ScrollView
                  keyboardShouldPersistTaps='handled'
                  contentContainerStyle={[
                    styles.scrollContent,
                    {
                      paddingTop: Math.max(insets.top, 16),
                      paddingBottom: 20,
                    },
                  ]}
                  showsVerticalScrollIndicator={false}
              >
                <View style={styles.content}>
                  <AppText style={styles.title}>Create Account</AppText>

                  <AppText style={styles.subtitle}>
                    Enter your mobile number to get started
                  </AppText>

                  <View style={styles.inputContainer}>
                    <PhoneInput
                        value={mobile}
                        onChangeText={setMobile}
                    />
                  </View>

                  {!!error && (
                      <AppText style={styles.error}>{error}</AppText>
                  )}

                  <View style={styles.secureRow}>
                    <Ionicons
                        name='lock-closed'
                        size={14}
                        color='#6B7280'
                    />
                    <AppText style={styles.secureText}>
                      Your data is 100% secure with us
                    </AppText>
                  </View>

                  <Image
                      source={require('../../../assets/images/auth/register-phone.png')}
                      style={[
                        styles.illustration,
                        {
                          height: imageHeight,
                          width: width * 0.8,
                        },
                      ]}
                      resizeMode='contain'
                  />
                </View>

                <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
                  <AppButton
                      title='Continue'
                      loading={loading}
                      onPress={() => {
                        Keyboard.dismiss();
                        onContinue();
                      }}
                      style={styles.button}
                  />
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },

  content: {
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 36,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 15,
    color: '#6B7280',
    lineHeight: 22,
  },

  inputContainer: {
    marginTop: 28,
  },

  error: {
    marginTop: 10,
    color: '#DC2626',
    fontSize: 13,
  },

  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },

  secureText: {
    marginLeft: 6,
    fontSize: 13,
    color: '#6B7280',
  },

  illustration: {
    alignSelf: 'center',
    marginTop: 36,
    marginBottom: 20,
  },

  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },

  button: {
    height: 56,
    borderRadius: 16,
  },
});