import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

interface Props {
  stage: string;
}

const COLORS: Record<
  string,
  string
> = {
  Sowing: "#1565C0",
  Germination: "#43A047",
  Vegetative: "#2E7D32",
  Flowering: "#FB8C00",
  Harvesting: "#8E24AA",
};

export default function StageBadge({
  stage,
}: Props) {
  const color =
    COLORS[stage] ??
    "#2E7D32";

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor:
            `${color}20`,
        },
      ]}
    >
      <AppText
        style={[
          styles.text,
          {
            color,
          },
        ]}
      >
        {stage}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
  },

  text: {
    fontSize: 13,
    fontWeight: "700",
  },
});