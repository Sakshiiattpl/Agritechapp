import React from "react";

import {
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

export default function CropDetailScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <Ionicons
          name="leaf"
          size={70}
          color="#43A047"
        />

        <AppText style={styles.cropName}>
          Wheat
        </AppText>

        <AppText style={styles.subtitle}>
          Best Crop For Current Season
        </AppText>
      </View>

      <AppCard style={styles.card}>
        <InfoRow
          label="Season"
          value="Rabi"
        />

        <InfoRow
          label="Suitable Soil"
          value="Loamy Soil"
        />

        <InfoRow
          label="Temperature"
          value="20°C - 25°C"
        />

        <InfoRow
          label="Water Requirement"
          value="Medium"
        />

        <InfoRow
          label="Sowing Time"
          value="October - November"
        />
      </AppCard>

      <AppCard style={styles.card}>
        <AppText style={styles.heading}>
          Fertilizer Recommendation
        </AppText>

        <AppText style={styles.text}>
          • Nitrogen
        </AppText>

        <AppText style={styles.text}>
          • Phosphorus
        </AppText>

        <AppText style={styles.text}>
          • Potash
        </AppText>
      </AppCard>

      <AppCard style={styles.card}>
        <AppText style={styles.heading}>
          Common Diseases
        </AppText>

        <AppText style={styles.text}>
          • Rust
        </AppText>

        <AppText style={styles.text}>
          • Leaf Blight
        </AppText>

        <AppText style={styles.text}>
          • Powdery Mildew
        </AppText>
      </AppCard>

      <AppCard style={styles.card}>
        <AppText style={styles.heading}>
          Market Information
        </AppText>

        <InfoRow
          label="Current Price"
          value="₹2450 / Quintal"
        />

        <InfoRow
          label="Market"
          value="Jaipur Mandi"
        />
      </AppCard>

      <View style={styles.buttonGroup}>
        <AppButton
          title="Ask AI"
          onPress={() => {}}
        />

        <View style={{ height: 12 }} />

        <AppButton
          title="Contact Expert"
          onPress={() => {}}
        />
      </View>
    </ScrollView>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  hero: {
    alignItems: "center",
    marginBottom: 24,
  },

  cropName: {
    fontSize: 30,
    fontWeight: "800",
    marginTop: 12,
  },

  subtitle: {
    color: "#777",
    marginTop: 6,
  },

  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 18,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  label: {
    color: "#666",
  },

  value: {
    fontWeight: "700",
  },

  text: {
    marginBottom: 10,
    lineHeight: 22,
  },

  buttonGroup: {
    marginTop: 12,
  },
});