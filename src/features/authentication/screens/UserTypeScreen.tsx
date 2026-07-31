import React from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AppButton, AppText } from '@/components/ui';
import useUserType from '../hooks/useUserType';

export default function UserTypeScreen() {
  const { userTypes, selected, setSelected, onContinue } = useUserType();

  return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.container}>
          <ScrollView
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}
          >
            <AppText style={styles.title}>Select User Type</AppText>

            <AppText style={styles.subtitle}>
              Choose the option that best describes you.
            </AppText>

            {userTypes.map((item) => {
              const isSelected = selected === item.id;

              return (
                  <Pressable
                      key={item.id}
                      style={[
                        styles.card,
                        isSelected && styles.selectedCard,
                      ]}
                      onPress={() => setSelected(item.id)}
                  >
                    <View style={styles.left}>
                      <View
                          style={[
                            styles.iconBadge,
                            isSelected && styles.iconBadgeActive,
                          ]}
                      >
                        <Ionicons
                            name={item.icon}
                            size={20}
                            color={isSelected ? '#166534' : '#6B7280'}
                        />
                      </View>

                      <View style={styles.textCol}>
                        <AppText style={styles.cardText}>
                          {item.label}
                        </AppText>

                        <AppText style={styles.cardDescription}>
                          {item.description}
                        </AppText>
                      </View>
                    </View>

                    <View
                        style={[
                          styles.radio,
                          isSelected && styles.radioActive,
                        ]}
                    >
                      {isSelected && (
                          <Ionicons
                              name='checkmark'
                              size={14}
                              color='#FFFFFF'
                          />
                      )}
                    </View>
                  </Pressable>
              );
            })}

            <View style={styles.bottomSpacing} />
          </ScrollView>

          <View style={styles.footer}>
            <AppButton
                title='Continue'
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
    marginBottom: 28,
    color: '#6B7280',
    fontSize: 15,
    lineHeight: 22,
  },

  card: {
    minHeight: 80,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 18,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  selectedCard: {
    borderColor: '#166534',
    backgroundColor: '#F0FDF4',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },

  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  iconBadgeActive: {
    backgroundColor: '#DCFCE7',
  },

  textCol: {
    flex: 1,
  },

  cardText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#111827',
  },

  cardDescription: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: '#6B7280',
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  radioActive: {
    borderColor: '#166534',
    backgroundColor: '#166534',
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