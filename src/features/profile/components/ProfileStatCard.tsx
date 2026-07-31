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
  ProfileStatistic,
} from "../types";

interface Props {
  item: ProfileStatistic;
}

export default function ProfileStatCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <Ionicons
        name={item.icon}
        size={28}
        color={item.color}
      />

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
    alignItems: "center",
    paddingVertical: 20,
  },

  value: {
    marginTop: 10,
    fontSize: 22,
    fontWeight: "700",
  },

  title: {
    marginTop: 4,
    color: "#777",
  },
});