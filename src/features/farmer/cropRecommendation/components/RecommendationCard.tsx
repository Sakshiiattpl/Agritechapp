import React from "react";

import {
  StyleSheet,
} from "react-native";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  crop: string;

  reason: string;

  onPress?: () => void;
}

export default function RecommendationCard({
  crop,
  reason,
  onPress,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        🤖 AI Recommendation
      </AppText>

      <AppText style={styles.crop}>
        {crop}
      </AppText>

      <AppText style={styles.reason}>
        {reason}
      </AppText>

      <AppButton
        title="View Details"
        onPress={onPress}
      />
    </AppCard>
  );
}

const styles =
  StyleSheet.create({
    card: {
      padding: 22,

      borderRadius: 20,

      marginBottom: 20,

      backgroundColor:
        "#E8F5E9",
    },

    title: {
      fontSize: 20,

      fontWeight: "800",
    },

    crop: {
      fontSize: 26,

      fontWeight: "800",

      marginVertical: 12,

      color: "#2E7D32",
    },

    reason: {
      lineHeight: 24,

      marginBottom: 18,
    },
  });