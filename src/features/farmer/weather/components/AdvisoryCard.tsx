import React from "react";

import {
  StyleSheet,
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
  WeatherAdvisory,
} from "../types";

interface Props {
  advisory: WeatherAdvisory;
}

export default function AdvisoryCard({
  advisory,
}: Props) {
  const color =
    advisory.severity === "High"
      ? "#E53935"
      : advisory.severity === "Medium"
      ? "#FB8C00"
      : "#43A047";

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: `${color}20`,
            },
          ]}
        >
          <Ionicons
            name={advisory.icon}
            size={24}
            color={color}
          />
        </View>

        <View style={styles.content}>
          <AppText style={styles.title}>
            {advisory.title}
          </AppText>

          <View
            style={[
              styles.badge,
              {
                backgroundColor: `${color}20`,
              },
            ]}
          >
            <AppText
              style={[
                styles.badgeText,
                {
                  color,
                },
              ]}
            >
              {advisory.severity}
            </AppText>
          </View>
        </View>
      </View>

      <AppText style={styles.description}>
        {advisory.description}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
  },

  badge: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#666",
  },
});