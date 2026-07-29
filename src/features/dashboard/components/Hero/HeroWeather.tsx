import React from "react";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "@/components/ui";
import { COLORS, FONT_SIZE, FONT_WEIGHT } from "@/theme/theme";

interface Props {
  temperature: number;
  condition: string;
}

export default function HeroWeather({
  temperature,
  condition,
}: Props) {
  return (
    <View style={styles.row}>
      <View>
        <AppText style={styles.temp}>
          {temperature}°
        </AppText>

        <AppText style={styles.condition}>
          {condition}
        </AppText>
      </View>

      <View style={styles.iconWrap}>
        <View style={styles.glow} />

        <Ionicons
          name="sunny"
          size={48}
          color="#FFD54F"
          style={styles.sunIcon}
        />

        <Ionicons
          name="cloud"
          size={40}
          color="#FFFFFF"
          style={styles.cloudIcon}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconWrap: {
    width: 90,
    height: 90,
    justifyContent: "center",
    alignItems: "center",
  },

  glow: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255, 213, 79, 0.25)",
  },

  sunIcon: {
    position: "absolute",
    top: 8,
    right: 10,
  },

  cloudIcon: {
    position: "absolute",
    bottom: 12,
    left: 4,
    opacity: 0.95,
  },

  temp: {
    color: COLORS.surface,
    fontSize: 50,
    fontWeight: FONT_WEIGHT.bold,
  },

  condition: {
    color: "#FFFFFFCC",
    marginTop: 20,
    fontSize: FONT_SIZE.sm,
  },
});