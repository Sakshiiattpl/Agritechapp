import React from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/ui";

export default function LoginFooter() {
  return (
    <View style={styles.container}>
      <AppText style={styles.text}>
        Don't have an account?
      </AppText>

      <AppText style={styles.signup}>
        Sign Up
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "center",
  },

  text: {
    color: "#6B7280",
  },

  signup: {
    marginLeft: 6,
    color: "#16A34A",
    fontWeight: "700",
  },
});