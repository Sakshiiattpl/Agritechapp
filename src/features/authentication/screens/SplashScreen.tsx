import React from "react";
import {
  View,
  StyleSheet,
  Image,
  ImageBackground,
  useWindowDimensions,
  Platform,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "@/components/ui";

import { useSplash } from "../hooks";

export default function SplashScreen() {
  useSplash();

  const { width, height } = useWindowDimensions();

  // Scale relative to the smaller dimension so layout stays
  // consistent on both phones and tablets (portrait/landscape safe).
  const scale = Math.min(width, height) / 375;

  return (
    <ImageBackground
      source={require("../../../assets/images/auth/splash.png")}
      style={styles.container}
      // "cover" fills the frame on every screen size without
      // distorting the artwork — this is what makes it responsive.
      resizeMode="cover"
    >
      <StatusBar barStyle="dark-content" />

      <SafeAreaView style={styles.safeArea}>
        {/* Top block: logo + wordmark, pinned near the top like the reference */}
        <View style={styles.topBlock}>
          {/* <Image
            source={require("../../../assets/images/auth/logo.png")}
            style={{
              width: 64 * scale,
              height: 64 * scale,
              marginBottom: 14 * scale,
            }}
            resizeMode="contain"
          /> */}

          {/* <View style={styles.wordmarkRow}>
            <AppText style={[styles.title, { fontSize: 30 * scale }]}>
              D ATTPL
            </AppText>
          </View>

          <AppText style={[styles.subtitle, { fontSize: 15 * scale }]}>
            AGRITECH
          </AppText>

          <AppText style={[styles.superAppTag, { fontSize: 11 * scale }]}>
            Super App
          </AppText>

          <AppText style={[styles.tagline, { fontSize: 13 * scale }]}>
            Swasth Bharat • Samriddh Kisan
          </AppText> */}
        </View>

        {/* Spacer lets the background illustration show through untouched */}
        <View style={styles.illustrationSpace} />

        {/* Bottom: progress dots + footer strip, same as the reference */}
        <View style={styles.bottomBlock}>
          <View style={styles.dotsRow}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>

          <View style={styles.footer}>
            <AppText style={[styles.footerText, { fontSize: 12 * scale }]}>
              One App • All Agri Services
            </AppText>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  safeArea: {
    flex: 1,
    justifyContent: "space-between",
  },

  topBlock: {
    alignItems: "center",
    paddingTop: Platform.OS === "android" ? 32 : 12,
    paddingHorizontal: "10%",
  },

  wordmarkRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    fontWeight: "800",
    color: "#14532D",
    textAlign: "center",
  },

  subtitle: {
    fontWeight: "700",
    color: "#14532D",
    letterSpacing: 4,
    textAlign: "center",
    marginTop: 2,
  },

  superAppTag: {
    color: "#16A34A",
    fontWeight: "600",
    letterSpacing: 2,
    marginTop: 4,
  },

  tagline: {
    marginTop: 10,
    color: "#4B5563",
    fontWeight: "500",
    textAlign: "center",
  },

  illustrationSpace: {
    flex: 1,
  },

  bottomBlock: {
    alignItems: "center",
    paddingBottom: 18,
  },

  dotsRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 14,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(22,101,52,0.25)",
  },

  dotActive: {
    width: 18,
    backgroundColor: "#166534",
  },

  footer: {
    justifyContent: "center",
    alignItems: "center",
  },

  footerText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});