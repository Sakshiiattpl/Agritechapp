import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import {
  AppBadge,
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

import type { Loan } from "../types";

interface Props {
  loan: Loan;
  onPress: () => void;
}

export default function LoanCard({
  loan,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <AppText style={styles.bank}>
              {loan.bank}
            </AppText>

            <AppText>
              {loan.scheme}
            </AppText>
          </View>

          <AppBadge
            label={`${loan.interestRate}%`}
            variant="success"
          />
        </View>

        <View style={styles.info}>
          <Info
            label="Loan Amount"
            value={`₹${loan.amount.toLocaleString()}`}
          />

          <Info
            label="Maximum"
            value={`₹${loan.maxAmount.toLocaleString()}`}
          />

          <Info
            label="Tenure"
            value={`${loan.tenure} Months`}
          />

          <Info
            label="Processing"
            value={loan.processingTime}
          />
        </View>

        <AppButton
          title="View Details"
          onPress={onPress}
        />
      </AppCard>
    </Pressable>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.item}>
      <AppText style={styles.label}>
        {label}
      </AppText>

      <AppText style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  bank: {
    fontSize: 18,
    fontWeight: "700",
  },

  info: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 18,
  },

  item: {
    width: "50%",
    marginBottom: 12,
  },

  label: {
    color: "#777",
    fontSize: 12,
  },

  value: {
    marginTop: 4,
    fontWeight: "700",
  },
});