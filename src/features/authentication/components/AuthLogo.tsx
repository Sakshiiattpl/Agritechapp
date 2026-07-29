import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AuthLogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🌾</Text>

      <Text style={styles.title}>
        ATTPL
      </Text>

      <Text style={styles.subTitle}>
        AGRITECH
      </Text>

      <Text style={styles.tagline}>
        Smart Farming Ecosystem
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },

  logo: {
    fontSize: 70,
    marginBottom: 10,
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2E7D32",
  },

  subTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#444",
  },

  tagline: {
    marginTop: 8,
    fontSize: 15,
    color: "#666",
  },
});