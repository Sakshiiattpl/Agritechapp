import React from "react";

import {
  Image,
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
  AppHeader,
  AppScreen,
  AppText,
} from "@/components/ui";

export default function CropDetailScreen() {
  const crop = {
    cropName: "Wheat",

    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",

    suitability: 96,

    season: "Rabi",

    soilType: "Black Soil",

    waterRequirement: "Medium",

    duration: "120 Days",

    profitability: "High",

    fertilizer: "NPK 20:20:20",

    expectedYield: "22 Quintal / Acre",

    expectedProfit: "₹82,000",

    aiRecommendation:
      "Based on your soil, weather and season, Wheat is highly suitable for cultivation.",

    cultivationSteps: [
      "Prepare the field",
      "Use certified seeds",
      "Sow seeds uniformly",
      "Maintain irrigation",
      "Apply fertilizer",
      "Harvest after maturity",
    ],
  };

  return (
    <AppScreen>
      <AppHeader title="Crop Details" />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{
            uri: crop.image,
          }}
          style={styles.image}
        />

        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <AppText style={styles.title}>
                {crop.cropName}
              </AppText>

              <AppText
                style={styles.subtitle}
              >
                {crop.season}
              </AppText>
            </View>

            <View style={styles.badge}>
              <AppText
                style={styles.badgeText}
              >
                {crop.suitability}% Match
              </AppText>
            </View>
          </View>

          <AppCard style={styles.card}>
            <AppText style={styles.cardTitle}>
              Crop Information
            </AppText>

            <InfoRow
              label="Soil Type"
              value={crop.soilType}
            />

            <InfoRow
              label="Water"
              value={
                crop.waterRequirement
              }
            />

            <InfoRow
              label="Duration"
              value={crop.duration}
            />

            <InfoRow
              label="Profitability"
              value={
                crop.profitability
              }
            />
          </AppCard>

          <AppCard style={styles.aiCard}>
            <View style={styles.aiHeader}>
              <Ionicons
                name="sparkles"
                size={24}
                color="#2E7D32"
              />

              <AppText
                style={styles.cardTitle}
              >
                AI Recommendation
              </AppText>
            </View>

            <AppText
              style={styles.aiText}
            >
              {crop.aiRecommendation}
            </AppText>
          </AppCard>

          <AppCard style={styles.card}>
            <AppText style={styles.cardTitle}>
              Cultivation Steps
            </AppText>

            {crop.cultivationSteps.map(
              (step, index) => (
                <View
                  key={index}
                  style={styles.step}
                >
                  <View
                    style={
                      styles.stepCircle
                    }
                  >
                    <AppText
                      style={
                        styles.stepNumber
                      }
                    >
                      {index + 1}
                    </AppText>
                  </View>

                  <AppText>
                    {step}
                  </AppText>
                </View>
              )
            )}
          </AppCard>

          <AppCard style={styles.card}>
            <AppText style={styles.cardTitle}>
              Fertilizer
            </AppText>

            <AppText>
              {crop.fertilizer}
            </AppText>
          </AppCard>

          <AppCard style={styles.card}>
            <AppText style={styles.cardTitle}>
              Expected Yield
            </AppText>

            <InfoRow
              label="Yield"
              value={
                crop.expectedYield
              }
            />

            <InfoRow
              label="Profit"
              value={
                crop.expectedProfit
              }
            />
          </AppCard>

          <AppButton
            title="Start Cultivation"
            onPress={() => {}}
            style={styles.button}
          />
        </View>
      </ScrollView>
    </AppScreen>
  );
}

interface InfoRowProps {
  label: string;

  value: string;
}

function InfoRow({
  label,
  value,
}: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <AppText
        style={styles.label}
      >
        {label}
      </AppText>

      <AppText
        style={styles.value}
      >
        {value}
      </AppText>
    </View>
  );
}

const styles =
  StyleSheet.create({
    image: {
      width: "100%",

      height: 240,
    },

    content: {
      padding: 20,
    },

    header: {
      flexDirection: "row",

      justifyContent:
        "space-between",

      alignItems: "center",

      marginBottom: 20,
    },

    title: {
      fontSize: 28,

      fontWeight: "800",
    },

    subtitle: {
      color: "#666",

      marginTop: 6,
    },

    badge: {
      backgroundColor:
        "#E8F5E9",

      paddingHorizontal: 14,

      paddingVertical: 8,

      borderRadius: 20,
    },

    badgeText: {
      color: "#2E7D32",

      fontWeight: "700",
    },

    card: {
      padding: 18,

      marginBottom: 18,

      borderRadius: 18,
    },

    aiCard: {
      padding: 18,

      marginBottom: 18,

      backgroundColor:
        "#F1F8E9",

      borderRadius: 18,
    },

    aiHeader: {
      flexDirection: "row",

      alignItems: "center",

      marginBottom: 12,

      gap: 8,
    },

    aiText: {
      lineHeight: 24,
    },

    cardTitle: {
      fontSize: 18,

      fontWeight: "700",

      marginBottom: 16,
    },

    infoRow: {
      flexDirection: "row",

      justifyContent:
        "space-between",

      paddingVertical: 10,

      borderBottomWidth: 1,

      borderBottomColor:
        "#F1F1F1",
    },

    label: {
      color: "#666",
    },

    value: {
      fontWeight: "700",
    },

    step: {
      flexDirection: "row",

      alignItems: "center",

      marginBottom: 16,
    },

    stepCircle: {
      width: 32,

      height: 32,

      borderRadius: 16,

      backgroundColor:
        "#2E7D32",

      justifyContent: "center",

      alignItems: "center",

      marginRight: 14,
    },

    stepNumber: {
      color: "#FFF",

      fontWeight: "700",
    },

    button: {
      marginTop: 10,

      marginBottom: 40,
    },
  });