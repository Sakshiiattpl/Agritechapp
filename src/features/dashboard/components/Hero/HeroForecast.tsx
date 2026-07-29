import React from "react";
import { View, StyleSheet } from "react-native";
import { AppText } from "@/components/ui";
import { RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from "@/theme/theme";

const DAYS = [
  "Today",
  "Tomorrow",
  "7 Days",
];

export default function HeroForecast() {
  return (
    <View style={styles.row}>
      {DAYS.map((item) => (
        <View key={item} style={styles.chip}>
          <AppText style={styles.text}>{item}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },

  chip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: RADIUS.pill ?? 20,
    backgroundColor: "rgba(255,255,255,.18)",
    marginRight: SPACING.sm ?? 10,
  },

  text: {
    color: "#FFFFFF",
    fontWeight: FONT_WEIGHT.medium ?? "600",
    fontSize: FONT_SIZE.xs ?? 13,
  },
});