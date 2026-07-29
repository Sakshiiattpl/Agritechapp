import React from "react";
import { AppCard, AppText } from "@/components/ui";
import { StyleSheet } from "react-native";
import type { Warehouse } from "../types";

export default function WarehouseCard({
  item,
}: {
  item: Warehouse;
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
        {item.capacity}
      </AppText>

      <AppText>
        ⭐ {item.rating}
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