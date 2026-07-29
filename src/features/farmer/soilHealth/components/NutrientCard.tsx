import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  SoilNutrient,
} from "../types";

interface Props {
  item: SoilNutrient;
}

export default function NutrientCard({
  item,
}: Props) {
  const levelColor =
    item.level === "High"
      ? "#43A047"
      : item.level === "Medium"
      ? "#FB8C00"
      : "#E53935";

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <AppText style={styles.name}>
          {item.name}
        </AppText>

        <View
          style={[
            styles.badge,
            {
              backgroundColor: `${levelColor}20`,
            },
          ]}
        >
          <AppText
            style={[
              styles.badgeText,
              {
                color: levelColor,
              },
            ]}
          >
            {item.level}
          </AppText>
        </View>
      </View>

      <AppText style={styles.value}>
        {item.value}
      </AppText>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              backgroundColor: levelColor,
              width:
                item.level === "High"
                  ? "90%"
                  : item.level === "Medium"
                  ? "60%"
                  : "35%",
            },
          ]}
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  value: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: "800",
    color: "#333",
  },

  progressBackground: {
    height: 8,
    borderRadius: 8,
    backgroundColor: "#E0E0E0",
    marginTop: 14,
    overflow: "hidden",
  },

  progress: {
    height: 8,
    borderRadius: 8,
  },
});