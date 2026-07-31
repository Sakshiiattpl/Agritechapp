import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton, AppText } from '@/components/ui';
import useRegisterDetails from '../hooks/useRegisterDetails';

export default function RegisterDetailsScreen() {
  const {
    fullName,
    setFullName,
    email,
    setEmail,
    state,
    setState,
    district,
    setDistrict,
    loading,
    error,
    onContinue,
  } = useRegisterDetails();

  return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={10}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
              <ScrollView
                  keyboardShouldPersistTaps='handled'
                  contentContainerStyle={styles.content}
                  showsVerticalScrollIndicator={false}
              >
                <AppText style={styles.title}>Tell Us About You</AppText>

                <AppText style={styles.subtitle}>
                  Please enter your details
                </AppText>

                <Field
                    label='Full Name'
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder='Ramesh Kumar'
                />

                <Field
                    label='Email Address'
                    value={email}
                    onChangeText={setEmail}
                    placeholder='ramesh@gmail.com'
                    keyboardType='email-address'
                    autoCapitalize='none'
                />

                <Field
                    label='State'
                    value={state}
                    onChangeText={setState}
                    placeholder='Madhya Pradesh'
                />

                <Field
                    label='District'
                    value={district}
                    onChangeText={setDistrict}
                    placeholder='Indore'
                />

                {!!error && (
                    <AppText style={styles.error}>{error}</AppText>
                )}

                <View style={styles.bottomSpacing} />
              </ScrollView>

              <View style={styles.footer}>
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
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences' | 'words';
}) {
  return (
      <View style={styles.field}>
        <AppText style={styles.label}>{props.label}</AppText>

        <TextInput
            value={props.value}
            onChangeText={props.onChangeText}
            placeholder={props.placeholder}
            placeholderTextColor='#9CA3AF'
            keyboardType={props.keyboardType}
            autoCapitalize={props.autoCapitalize}
            style={styles.input}
        />
      </View>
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
    paddingBottom: 120,
  },

  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    color: '#111827',
    includeFontPadding: false,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    color: '#6B7280',
    marginBottom: 28,
  },

  field: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
    fontWeight: '600',
    marginBottom: 8,
  },

  input: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },

  error: {
    marginTop: 4,
    color: '#DC2626',
    fontSize: 13,
    lineHeight: 18,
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
  },

  button: {
    height: 56,
    borderRadius: 16,
  },
});