import React from "react";
import { StyleSheet } from "react-native";

import {
  AppBadge,
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  eligible: boolean;
  amount: number;
  reason: string;
}

export default function EligibilityCard({
  eligible,
  amount,
  reason,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppBadge
        label={
          eligible
            ? "Eligible"
            : "Not Eligible"
        }
        variant={
          eligible
            ? "success"
            : "error"
        }
      />

      <AppText style={styles.amount}>
        Eligible Amount
      </AppText>

      <AppText style={styles.value}>
        ₹{amount.toLocaleString()}
      </AppText>

      <AppText style={styles.reason}>
        {reason}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
  },

  amount: {
    marginTop: 16,
    color: "#777",
  },

  value: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: "700",
    color: "#2E7D32",
  },

  reason: {
    marginTop: 16,
    lineHeight: 22,
  },
});