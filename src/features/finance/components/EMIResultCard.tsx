import React from "react";
import { StyleSheet, View } from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type { EMIResult } from "../types";

interface Props {
  result: EMIResult;
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <AppText>{label}</AppText>

      <AppText style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

export default function EMIResultCard({
  result,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        EMI Calculation
      </AppText>

      <Row
        label="Loan Amount"
        value={`₹${result.loanAmount.toLocaleString()}`}
      />

      <Row
        label="Interest Rate"
        value={`${result.interestRate}%`}
      />

      <Row
        label="Tenure"
        value={`${result.tenure} Months`}
      />

      <Row
        label="Monthly EMI"
        value={`₹${result.emi.toLocaleString()}`}
      />

      <Row
        label="Total Interest"
        value={`₹${result.totalInterest.toLocaleString()}`}
      />

      <Row
        label="Total Amount"
        value={`₹${result.totalAmount.toLocaleString()}`}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  value: {
    fontWeight: "700",
    color: "#2E7D32",
  },
});