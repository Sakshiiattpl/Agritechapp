import React from "react";

import {
  View,
  StyleSheet,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

export default function WelcomeHero() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <AppText style={styles.logoText}>
          🌾
        </AppText>
      </View>

      <AppText style={styles.title}>
        ATTPL AGRITECH
      </AppText>

      <AppText style={styles.subtitle}>
        India's Smart Farming Platform
      </AppText>

      <AppText style={styles.description}>
        Empowering farmers with Artificial Intelligence,
        Marketplace, Government Schemes, Smart Equipment,
        Analytics and Financial Services.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 30,
  },

  logo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  logoText: {
    fontSize: 52,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#2E7D32",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#555",
    marginBottom: 14,
    textAlign: "center",
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 24,
  },
});