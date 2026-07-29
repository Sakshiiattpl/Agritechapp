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
  SoilParameter,
} from "../types";

interface Props {
  item: SoilParameter;
}

export default function SoilParameterCard({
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
          size={24}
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

          {item.unit ? (
            <AppText style={styles.unit}>
              {item.unit}
            </AppText>
          ) : null}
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
    width: 54,
    height: 54,
    borderRadius: 27,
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
    marginTop: 6,
  },

  value: {
    fontSize: 24,
    fontWeight: "800",
    color: "#222",
  },

  unit: {
    marginLeft: 4,
    marginBottom: 3,
    fontSize: 14,
    color: "#777",
    fontWeight: "600",
  },
});