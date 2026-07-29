import React from "react";
import { AppCard, AppText } from "@/components/ui";
import { StyleSheet } from "react-native";
import type { ColdStorage } from "../types";

export default function ColdStorageCard({
  item,
}: {
  item: ColdStorage;
}) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        {item.name}
      </AppText>

      <AppText>
        {item.location}
      </AppText>

      <AppText>
        {item.temperature}
      </AppText>

      <AppText>
        {item.capacity}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 14,
  },
  title: {
    fontWeight: "700",
  },
});