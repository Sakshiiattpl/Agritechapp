import React from "react";

import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui";
import type { CropProblem } from "../types";

const RISK_COLOR: Record<string, string> = {
  Low: "#2E7D32",
  Medium: "#F9A825",
  High: "#C62828",
};

interface Props {
  problem: CropProblem;
}

export default function ProblemRow({ problem }: Props) {
  const color = RISK_COLOR[problem.riskLevel] ?? "#666";

  return (
    <View style={styles.row}>
      <AppText style={styles.name}>{problem.name}</AppText>

      <View style={[styles.pill, { backgroundColor: `${color}20` }]}>
        <AppText style={[styles.pillText, { color }]}>
          {problem.riskLevel} Risk
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pillText: {
    fontSize: 12,
    fontWeight: "700",
  },
});
