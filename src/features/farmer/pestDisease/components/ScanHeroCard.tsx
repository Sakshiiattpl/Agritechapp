import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

export default function ScanHeroCard() {
  return (
    <AppCard style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons
          name="scan-circle"
          size={72}
          color="#2E7D32"
        />
      </View>

      <AppText style={styles.title}>
        AI Disease Detection
      </AppText>

      <AppText style={styles.description}>
        Capture or upload a clear photo of the crop leaf.
        Our AI will identify possible diseases and recommend
        treatment, prevention, and farming advice.
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
  },

  iconContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 10,
    textAlign: "center",
  },

  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#666",
    textAlign: "center",
  },
});