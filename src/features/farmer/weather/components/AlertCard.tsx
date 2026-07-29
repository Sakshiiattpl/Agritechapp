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
  WeatherAlert,
} from "../types";

interface Props {
  alert: WeatherAlert;
}

export default function AlertCard({
  alert,
}: Props) {
  return (
    <AppCard
      style={[
        styles.card,
        {
          borderLeftColor: alert.color,
        },
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: `${alert.color}20`,
            },
          ]}
        >
          <Ionicons
            name={alert.icon}
            size={24}
            color={alert.color}
          />
        </View>

        <View style={styles.content}>
          <AppText style={styles.title}>
            {alert.title}
          </AppText>

          <View
            style={[
              styles.typeBadge,
              {
                backgroundColor: `${alert.color}20`,
              },
            ]}
          >
            <AppText
              style={[
                styles.typeText,
                {
                  color: alert.color,
                },
              ]}
            >
              {alert.type}
            </AppText>
          </View>
        </View>
      </View>

      <AppText style={styles.description}>
        {alert.description}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    borderLeftWidth: 5,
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

  typeBadge: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },

  typeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#666",
  },
});