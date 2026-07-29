import React from "react";

import { SafeAreaView, StyleSheet, View, Image } from "react-native";

import { router } from "expo-router";

import { AppButton, AppText } from "@/components/ui";

export default function SuccessScreen() {
  function onContinue() {
    router.replace("/(auth)/complete-profile");
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageWrap}>
          {/* Filename typo fix: "sucess.png" -> "success.png". If your
              actual asset is really named "sucess.png", revert this line
              instead of renaming the file. */}
          <Image
            source={require("../../../assets/images/auth/sucess.png")}
            resizeMode="contain"
            style={styles.image}
          />

          {/* Reference overlays the checkmark on top of the illustration,
              not stacked below it as a separate block. */}
          <View style={styles.checkCircle}>
            <AppText style={styles.check}>✓</AppText>
          </View>
        </View>

        <AppText style={styles.title}>Welcome to</AppText>

        <AppText style={styles.brand}>D ATTPL Agritech!</AppText>

        <AppText style={styles.subtitle}>
          Your account has been created successfully.
        </AppText>

        <AppButton title="Explore App" style={styles.button} onPress={onContinue} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },

  imageWrap: {
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    height: 220,
  },

  checkCircle: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#16A34A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },

  check: {
    fontSize: 42,
    color: "#FFFFFF",
    fontWeight: "700",
  },

  title: {
    marginTop: 32,
    textAlign: "center",
    fontSize: 22,
    color: "#374151",
  },

  brand: {
    marginTop: 4,
    textAlign: "center",
    fontSize: 30,
    fontWeight: "700",
    color: "#166534",
  },

  subtitle: {
    marginTop: 18,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 16,
    lineHeight: 24,
  },

  button: {
    marginTop: 40,
    height: 56,
    borderRadius: 16,
  },
});