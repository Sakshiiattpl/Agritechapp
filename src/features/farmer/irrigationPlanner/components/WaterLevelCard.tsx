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
  WaterLevel,
} from "../types";

interface Props {
  item: WaterLevel;
}

export default function WaterLevelCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: `${item.color}20`,
          },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={26}
          color={item.color}
        />
      </View>

      <View style={styles.content}>
        <AppText style={styles.title}>
          {item.title}
        </AppText>

        <View style={styles.valueRow}>
          <AppText style={styles.value}>
            {item.value}
          </AppText>

          <AppText style={styles.unit}>
            {item.unit}
          </AppText>
        </View>

        <View style={styles.progressBackground}>
          <View
  style={[
    styles.progress,
    {
      width:
        item.unit === "%"
          ? Number(item.value)
          : 60,
      backgroundColor: item.color,
    },
  ]}
/>
        </View>
      </View>
    </AppCard>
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
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#666",
  },

  valueRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 5,
  },

  value: {
    fontSize: 26,
    fontWeight: "800",
    color: "#222",
  },

  unit: {
    fontSize: 14,
    color: "#777",
    fontWeight: "600",
    marginLeft: 5,
    marginBottom: 4,
  },

  progressBackground: {
    height: 8,
    borderRadius: 8,
    backgroundColor: "#E0E0E0",
    marginTop: 12,
    overflow: "hidden",
  },

  progress: {
    height: 8,
    borderRadius: 8,
  },
});