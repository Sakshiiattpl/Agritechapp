import React from "react";

import {
  Image,
  StyleSheet,
  View,
} from "react-native";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

import {
  Colors,
  Radius,
  Spacing,
} from "@/theme";

import type {
  CropAdvisory,
} from "../types";

interface Props {
  item: CropAdvisory;
  onPress?: () => void;
}

export default function CropAdvisoryCard({
  item,
  onPress,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <Image
        source={
          item.image
            ? { uri: item.image }
            : require("../../../../assets/images/placeholders/crop.png")
        }
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <AppText style={styles.crop}>
          {item.crop}
        </AppText>

        <AppText style={styles.title}>
          {item.title}
        </AppText>

        <AppText style={styles.description}>
          {item.description}
        </AppText>

        <View style={styles.row}>
          <View style={styles.tag}>
            <AppText style={styles.tagText}>
              🌱 {item.season}
            </AppText>
          </View>

          <View style={styles.tag}>
            <AppText style={styles.tagText}>
              🌾 {item.soil}
            </AppText>
          </View>
        </View>

        <AppText style={styles.sowing}>
          Sowing : {item.sowing}
        </AppText>

        <AppButton
          title="View Details"
          onPress={onPress}
          style={styles.button}
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.lg,
    borderRadius: Radius.xl,
    overflow: "hidden",
    padding: 0,
  },

  image: {
    width: "100%",
    height: 180,
    backgroundColor: "#E8F5E9",
  },

  content: {
    padding: Spacing.lg,
  },

  crop: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.primary,
    marginBottom: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 14,
  },

  row: {
    flexDirection: "row",
    marginBottom: 12,
  },

  tag: {
    backgroundColor: "#E8F5E9",
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },

  tagText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.primary,
  },

  sowing: {
    fontSize: 14,
    marginBottom: 16,
  },

  button: {
    borderRadius: Radius.md,
  },
});