import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { useRouter } from "expo-router";

import { AppText } from "@/components/ui";

import { FarmSummary } from "../types";

interface Props {
  summary: FarmSummary;
}

export default function FarmSummaryCard({ summary }: Props) {
  const router = useRouter();

  const rows: { label: string; value: string }[] = [
    { label: "Farm Area", value: summary.farmArea },
    { label: "Current Crop", value: summary.currentCrop },
    { label: "Growth Stage", value: summary.growthStage },
    { label: "Expected Harvest", value: summary.expectedHarvest },
  ];

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push("/my-farm" as any)}
    >
      <AppText style={styles.header}>My Farm Summary</AppText>

      <View style={styles.grid}>
        {rows.map((row) => (
          <View key={row.label} style={styles.item}>
            <AppText style={styles.label}>{row.label}</AppText>
            <AppText style={styles.value}>{row.value}</AppText>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },

  header: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 12,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  item: {
    width: "50%",
    marginBottom: 10,
  },

  label: {
    fontSize: 12,
    color: "#757575",
  },

  value: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
  },
});