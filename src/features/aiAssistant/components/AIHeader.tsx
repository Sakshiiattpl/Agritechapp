import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

export default function AIHeader() {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Ionicons
            name="sparkles"
            size={28}
            color="#FFF"
          />
        </View>

        <View style={styles.content}>
          <AppText style={styles.title}>
            Kisan AI Assistant
          </AppText>

          <AppText style={styles.subtitle}>
            Ask anything about farming,
            crops, weather & diseases.
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    backgroundColor: "#2E7D32",
    borderRadius: 22,
    padding: 20,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  content: {
    flex: 1,
  },

  title: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    color: "#FFF",
    marginTop: 6,
    opacity: 0.9,
  },
});