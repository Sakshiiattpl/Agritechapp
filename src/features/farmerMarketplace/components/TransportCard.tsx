import React from "react";
import { AppCard, AppText } from "@/components/ui";
import { StyleSheet } from "react-native";
import type { TransportBooking } from "../types";

export default function TransportCard({
  item,
}: {
  item: TransportBooking;
}) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        {item.vehicle}
      </AppText>

      <AppText>
        Driver : {item.driver}
      </AppText>

      <AppText>
        {item.mobile}
      </AppText>

      <AppText>
        ₹{item.price}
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