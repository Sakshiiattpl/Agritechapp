import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  AppButton,
  AppCard,
  AppText,
} from '@/components/ui';

export default function CropDetailScreen() {
  return (
      <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
      >
        {/* Hero section */}
        <View style={styles.heroCard}>
          <Image
              source={require('../../../../assets/images/placeholders/crop.png')}
              style={styles.heroImage}
              resizeMode='cover'
          />

          <View style={styles.overlay} />

          <View style={styles.heroContent}>
            <View style={styles.cropBadge}>
              <Ionicons
                  name='leaf'
                  size={16}
                  color='#FFFFFF'
              />
              <AppText style={styles.badgeText}>
                Recommended crop
              </AppText>
            </View>

            <AppText style={styles.cropName}>
              Wheat
            </AppText>

            <AppText style={styles.subtitle}>
              Best crop for the current season
            </AppText>

            <View style={styles.chipRow}>
              <View style={styles.heroChip}>
                <Ionicons
                    name='sunny-outline'
                    size={14}
                    color='#FFFFFF'
                />
                <AppText style={styles.heroChipText}>
                  Rabi
                </AppText>
              </View>

              <View style={styles.heroChip}>
                <Ionicons
                    name='thermometer-outline'
                    size={14}
                    color='#FFFFFF'
                />
                <AppText style={styles.heroChipText}>
                  20–25°C
                </AppText>
              </View>
            </View>
          </View>
        </View>

        {/* Crop information */}
        <AppCard style={styles.card}>
          <SectionTitle
              icon='information-circle'
              title='Crop information'
          />

          <InfoRow
              label='Season'
              value='Rabi'
          />
          <InfoRow
              label='Suitable soil'
              value='Loamy soil'
          />
          <InfoRow
              label='Temperature'
              value='20°C - 25°C'
          />
          <InfoRow
              label='Water requirement'
              value='Medium'
          />
          <InfoRow
              label='Sowing time'
              value='October - November'
          />
        </AppCard>

        {/* Fertilizer */}
        <AppCard style={styles.card}>
          <SectionTitle
              icon='flask'
              title='Fertilizer recommendation'
          />

          <Bullet text='Nitrogen (N) for vegetative growth' />
          <Bullet text='Phosphorus (P) for root development' />
          <Bullet text='Potash (K) for grain quality and resistance' />
        </AppCard>

        {/* Diseases */}
        <AppCard style={styles.card}>
          <SectionTitle
              icon='medkit'
              title='Common diseases'
          />

          <Bullet text='Rust' />
          <Bullet text='Leaf blight' />
          <Bullet text='Powdery mildew' />
        </AppCard>

        {/* Market */}
        <AppCard style={styles.card}>
          <SectionTitle
              icon='trending-up'
              title='Market information'
          />

          <InfoRow
              label='Current price'
              value='₹2,450 / Quintal'
          />
          <InfoRow
              label='Market'
              value='Jaipur Mandi'
          />
        </AppCard>

        {/* Action buttons */}
        <View style={styles.buttonGroup}>
          <AppButton
              title='Ask AI'
              onPress={() => {}}
              style={styles.primaryButton}
          />

        </View>
      </ScrollView>
  );
}

function SectionTitle({
                        icon,
                        title,
                      }: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
}) {
  return (
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIcon}>
          <Ionicons
              name={icon}
              size={18}
              color='#16A34A'
          />
        </View>

        <AppText style={styles.heading}>
          {title}
        </AppText>
      </View>
  );
}

function InfoRow({
                   label,
                   value,
                 }: {
  label: string;
  value: string;
}) {
  return (
      <View style={styles.infoRow}>
        <AppText style={styles.label}>
          {label}
        </AppText>

        <AppText style={styles.value}>
          {value}
        </AppText>
      </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
      <View style={styles.bulletRow}>
        <Ionicons
            name='checkmark-circle'
            size={18}
            color='#16A34A'
        />
        <AppText style={styles.bulletText}>
          {text}
        </AppText>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  content: {
    padding: 16,
    paddingBottom: 32,
  },

  heroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
    position: 'relative',
  },

  heroImage: {
    width: '100%',
    height: 260,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  heroContent: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
  },

  cropBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(22,163,74,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    marginBottom: 12,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },

  cropName: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: '#E5E7EB',
    lineHeight: 22,
  },

  chipRow: {
    flexDirection: 'row',
    marginTop: 16,
  },

  heroChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    marginRight: 10,
  },

  heroChipText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },

  card: {
    padding: 20,
    borderRadius: 22,
    marginBottom: 18,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  heading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },

  label: {
    fontSize: 14,
    color: '#6B7280',
  },

  value: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },

  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },

  bulletText: {
    marginLeft: 10,
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    flex: 1,
  },

  buttonGroup: {
    marginTop: 8,
  },

  primaryButton: {
    borderRadius: 16,
    paddingVertical: 14,
  },
  
  buttonSpacer: {
    height: 12,
  },
});