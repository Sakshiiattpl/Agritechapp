import React from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/ui";

export default function LoginHeader() {
  return (
    <View style={styles.container}>
      <AppText style={styles.title}>
        Welcome Back 👋
      </AppText>

      <AppText style={styles.subtitle}>
        Login to continue using ATTPL Agritech.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "#6B7280",
  },
});