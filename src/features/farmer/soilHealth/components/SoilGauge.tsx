import React from "react";

import { StyleSheet, View } from "react-native";

import { AppCard, AppText } from "@/components/ui";

interface Props {
  value: number;
}

function getStatus(score: number) {
  if (score >= 80) return { label: "Excellent", color: "#1B5E20" };
  if (score >= 60) return { label: "Good", color: "#2E7D32" };
  if (score >= 40) return { label: "Average", color: "#F9A825" };
  return { label: "Poor", color: "#C62828" };
}

export default function SoilGauge({ value }: Props) {
  const status = getStatus(value);

  return (
    <AppCard style={styles.card}>
      <View style={[styles.circle, { borderColor: status.color }]}>
        <AppText style={[styles.score, { color: status.color }]}>
          {value}
        </AppText>
        <AppText style={styles.max}>/100</AppText>
      </View>

      <View style={styles.info}>
        <AppText style={styles.label}>Soil Health Score</AppText>
        <View style={[styles.pill, { backgroundColor: `${status.color}20` }]}>
          <AppText style={[styles.pillText, { color: status.color }]}>
            {status.label}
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
  },
  circle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 5,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  score: {
    fontSize: 22,
    fontWeight: "800",
  },
  max: {
    fontSize: 11,
    color: "#8A8A8A",
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
  },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pillText: {
    fontSize: 12,
    fontWeight: "700",
  },
});
