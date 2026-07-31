import React from 'react';
import {
  StyleSheet,
  View,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';

import { AppButton, AppText } from '@/components/ui';
import useLocationPermission from '../hooks/useLocationPermission';

export default function LocationPermissionScreen() {
  const { options, selected, setSelected, loading, onConfirm } =
      useLocationPermission();

  return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.container}>
          <View style={styles.content}>
            <View style={styles.mapContainer}>
              <MapView
                  provider={PROVIDER_GOOGLE}
                  style={styles.map}
                  initialRegion={{
                    latitude: 22.7196,
                    longitude: 75.8577,
                    latitudeDelta: 0.08,
                    longitudeDelta: 0.08,
                  }}
                  showsUserLocation
                  showsMyLocationButton
              />
            </View>

            <AppText style={styles.title}>
              Allow location access
            </AppText>

            <AppText style={styles.subtitle}>
              We need your location to show relevant information and provide
              location-based services.
            </AppText>

            <View style={styles.options}>
              {options.map((item) => {
                const isSelected = selected === item.id;

                return (
                    <Pressable
                        key={item.id}
                        style={[
                          styles.option,
                          isSelected && styles.optionActive,
                        ]}
                        onPress={() => setSelected(item.id)}
                    >
                      <AppText style={styles.optionText}>
                        {item.title}
                      </AppText>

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
            </View>
          </View>

          <View style={styles.footer}>
            <AppButton
                title='Confirm'
                loading={loading}
                style={styles.button}
                onPress={onConfirm}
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
    paddingTop: 20,
  },

  mapContainer: {
    width: '100%',
    height: 240,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 28,
  },

  map: {
    width: '100%',
    height: '100%',
  },

  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    includeFontPadding: false,
  },

  subtitle: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 28,
    paddingHorizontal: 8,
  },

  options: {
    marginTop: 8,
  },

  option: {
    minHeight: 64,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 18,
    marginBottom: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  optionActive: {
    borderColor: '#16A34A',
    backgroundColor: '#F0FDF4',
  },

  optionText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#111827',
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
    borderColor: '#16A34A',
    backgroundColor: '#16A34A',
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