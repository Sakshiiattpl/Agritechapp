import React from "react";

import { Image, StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText } from "@/components/ui";

interface OnboardingItem {
  id: string;
  image: number;
  title: string;
  description: string;
}

interface Props {
  item: OnboardingItem;
}

export default function OnboardingCard({ item }: Props) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  if (!item) {
    return <View style={{ width, height }} />;
  }

  // Small phones (SE, etc.) get less text-block height reserved;
  // tall phones/tablets get more breathing room — scales instead of fixed px.
  const isSmallScreen = height < 700;

  return (
    // Explicit width/height instead of flex:1 — on web, flex:1 only
    // resolves to a real height if EVERY ancestor also has a resolved
    // height. Inside a horizontal FlatList that chain often breaks,
    // so the container collapses and the Image falls back to its
    // natural/intrinsic size instead of covering the screen.
    <View style={[styles.container, { width, height }]}>
      <Image
        source={item.image}
        style={{ width, height, position: "absolute", top: 0, left: 0 }}
        resizeMode="cover"
      />

      <View style={[styles.overlay, { width, height }]} />

      <View
        style={[
          styles.textBlock,
          {
            width,
            bottom: insets.bottom + (isSmallScreen ? 24 : 48),
            paddingHorizontal: isSmallScreen ? 20 : 28,
          },
        ]}
      >
        {/* <AppText style={[styles.title, isSmallScreen && styles.titleSmall]}>
          {item.title}
        </AppText>

        <AppText
          style={[styles.description, isSmallScreen && styles.descriptionSmall]}
        >
          {item.description}
        </AppText> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  textBlock: {
    position: "absolute",
    left: 0,
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },

  titleSmall: {
    fontSize: 22,
  },

  description: {
    marginTop: 16,
    textAlign: "center",
    color: "#F3F4F6",
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 10,
  },

  descriptionSmall: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 4,
  },
});