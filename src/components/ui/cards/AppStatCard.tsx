import React from "react";

import {
  StyleSheet,
  View,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import AppCard from "../AppCard";
import AppText from "../AppText";

interface AppStatCardProps {
  title: string;

  value: string | number;

  icon: keyof typeof Ionicons.glyphMap;

  color?: string;

  onPress?: () => void;
}

export default function AppStatCard({
  title,
  value,
  icon,
  color = "#2E7D32",
  onPress,
}: AppStatCardProps) {
  const Card = onPress
    ? TouchableOpacity
    : View;

  return (
    <Card
      onPress={onPress}
      activeOpacity={0.85}
      style={styles.wrapper}
    >
      <AppCard style={styles.card}>
        <View
          style={[
            styles.icon,
            {
              backgroundColor: color,
            },
          ]}
        >
          <Ionicons
            name={icon}
            size={24}
            color="#FFF"
          />
        </View>

        <AppText style={styles.value}>
          {value}
        </AppText>

        <AppText style={styles.title}>
          {title}
        </AppText>
      </AppCard>
    </Card>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "48%",
    marginBottom: 16,
  },

  card: {
    alignItems: "center",
    paddingVertical: 22,
  },

  icon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  value: {
    fontSize: 24,
    fontWeight: "700",
  },

  title: {
    marginTop: 6,
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },
});