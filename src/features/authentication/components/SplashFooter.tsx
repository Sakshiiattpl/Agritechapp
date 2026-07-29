import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SplashFooter() {
  return (
    <View style={styles.container}>
      <Text style={styles.version}>
        Version 1.0.0
      </Text>

      <Text style={styles.powered}>
        Powered by ATTPL GROUP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingBottom: 30,
  },

  version: {
    color: "#666",
  },

  powered: {
    marginTop: 5,
    color: "#999",
  },
});