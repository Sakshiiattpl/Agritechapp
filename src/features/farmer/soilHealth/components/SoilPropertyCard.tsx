import React from "react";

import { StyleSheet } from "react-native";

import { AppCard, AppText } from "@/components/ui";

interface Props {
  title: string;
  value: string | number;
}

const STATUS_COLOR: Record<string, string> = {
  Low: "#C62828",
  Medium: "#F9A825",
  High: "#2E7D32",
};

export default function SoilPropertyCard({ title, value }: Props) {
  const color = STATUS_COLOR[String(value)];

  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>{title}</AppText>
      <AppText style={[styles.value, color ? { color } : null]}>
        {value}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
  },
  title: {
    fontSize: 12,
    color: "#8A8A8A",
    marginBottom: 6,
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
  },
});
