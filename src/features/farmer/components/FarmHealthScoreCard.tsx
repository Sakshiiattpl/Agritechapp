import React from "react";

import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppCard, AppText } from "@/components/ui";
import type { FarmHealthScore } from "../types";

interface Props {
  data: FarmHealthScore;
}

const STATUS_COLOR: Record<string, string> = {
  Poor: "#C62828",
  Average: "#F9A825",
  Good: "#2E7D32",
  Excellent: "#1B5E20",
};

export default function FarmHealthScoreCard({ data }: Props) {
  const color = STATUS_COLOR[data.status] ?? "#2E7D32";

  return (
    <AppCard style={styles.card}>
      <View
        style={[styles.scoreCircle, { borderColor: color }]}
      >
        <AppText style={[styles.scoreText, { color }]}>
          {data.score}
        </AppText>
        <AppText style={styles.scoreMax}>/100</AppText>
      </View>

      <View style={styles.info}>
        <AppText style={styles.label}>Farm Health Score</AppText>

        <View style={[styles.pill, { backgroundColor: `${color}20` }]}>
          <Ionicons name="leaf" size={14} color={color} />
          <AppText style={[styles.pillText, { color }]}>
            {data.status}
          </AppText>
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
    marginBottom: 16,
  },
  scoreCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  scoreText: {
    fontSize: 20,
    fontWeight: "800",
  },
  scoreMax: {
    fontSize: 11,
    color: "#8A8A8A",
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  pillText: {
    fontSize: 13,
    fontWeight: "700",
  },
});