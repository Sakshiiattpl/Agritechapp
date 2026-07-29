import React from "react";

import {
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  WeatherAction,
} from "../types";

interface Props {
  action: WeatherAction;
  onPress?: () => void;
}

export default function WeatherActionCard({
  action,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
    >
      <AppCard style={styles.card}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: `${action.color}20`,
            },
          ]}
        >
          <Ionicons
            name={action.icon}
            size={24}
            color={action.color}
          />
        </View>

        <View style={styles.content}>
          <AppText style={styles.title}>
            {action.title}
          </AppText>

          <AppText style={styles.subtitle}>
            Tap to view details
          </AppText>
        </View>

        <Ionicons
          name="chevron-forward"
          size={22}
          color="#999"
        />
      </AppCard>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#777",
  },
});