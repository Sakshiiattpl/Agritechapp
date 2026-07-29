import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";

import { AppText } from "@/components/ui";

import { COLORS, SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT } from "@/theme/theme";

interface Props {
  title: string;
  description: string;
  buttonTitle: string;
  imageUrl?: string;
  onPress?: () => void;
}

export default function BannerCard({
  title,
  description,
  buttonTitle,
  imageUrl,
  onPress,
}: Props) {
  const content = (
    <View style={styles.textWrap}>
      <AppText style={styles.title}>{title}</AppText>
      <AppText style={styles.description}>{description}</AppText>

      <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={onPress}>
        <AppText style={styles.buttonText}>{buttonTitle}</AppText>
      </TouchableOpacity>
    </View>
  );

  if (imageUrl) {
    return (
      <ImageBackground
        source={{ uri: imageUrl }}
        style={styles.card}
        imageStyle={styles.image}
      >
        <View style={styles.overlay} />
        {content}
      </ImageBackground>
    );
  }

  return <View style={styles.card}>{content}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.xl,
    overflow: "hidden",
  },
  image: {
    borderRadius: RADIUS.xl,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  textWrap: {
    maxWidth: "70%",
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.surface,
  },
  description: {
    marginTop: 4,
    fontSize: FONT_SIZE.base,
    color: COLORS.primaryTint,
  },
  button: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.base,
  },
});