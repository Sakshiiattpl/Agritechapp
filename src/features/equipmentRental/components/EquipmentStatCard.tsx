import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  EquipmentStatistic,
} from "../types";

interface Props {
  item: EquipmentStatistic;
}

export default function EquipmentStatCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View
        style={[
          styles.icon,
          {
            backgroundColor:
              `${item.color}20`,
          },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={24}
          color={item.color}
        />
      </View>

      <AppText style={styles.value}>
        {item.value}
      </AppText>

      <AppText style={styles.title}>
        {item.title}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    alignItems: "center",
    padding: 18,
  },

  icon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  value: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: "700",
  },

  title: {
    marginTop: 6,
    color: "#666",
  },
});