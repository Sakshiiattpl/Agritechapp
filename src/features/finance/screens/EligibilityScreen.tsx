import React, { useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from "react-native";

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
} from "@/components/ui";

import {
  EligibilityCard,
} from "../components";

export default function EligibilityScreen() {
  const [annualIncome, setAnnualIncome] =
    useState("");

  const [landArea, setLandArea] =
    useState("");

  const [existingLoan, setExistingLoan] =
    useState("");

  const [result, setResult] =
    useState<{
      eligible: boolean;
      amount: number;
      reason: string;
    } | null>(null);

  const checkEligibility = () => {
    const income = Number(annualIncome);
    const land = Number(landArea);
    const loan = Number(existingLoan || 0);

    if (!income || !land) {
      return;
    }

    let eligible = false;
    let amount = 0;
    let reason = "";

    if (income >= 100000 && land >= 1) {
      eligible = true;

      amount = Math.max(
        50000,
        income * 2 - loan
      );

      reason =
        "You are eligible based on the provided income and land holding.";
    } else {
      eligible = false;

      amount = 0;

      reason =
        "Income or land holding does not meet the minimum eligibility criteria.";
    }

    setResult({
      eligible,
      amount,
      reason,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Loan Eligibility"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard>
          <AppInput
            label="Annual Income (₹)"
            keyboardType="numeric"
            value={annualIncome}
            onChangeText={setAnnualIncome}
            placeholder="Enter annual income"
          />

          <AppInput
            label="Land Holding (Acres)"
            keyboardType="numeric"
            value={landArea}
            onChangeText={setLandArea}
            placeholder="Enter land area"
          />

          <AppInput
            label="Existing Loan (₹)"
            keyboardType="numeric"
            value={existingLoan}
            onChangeText={setExistingLoan}
            placeholder="0"
          />

          <AppButton
            title="Check Eligibility"
            onPress={checkEligibility}
          />
        </AppCard>

        {result && (
          <EligibilityCard
            eligible={result.eligible}
            amount={result.amount}
            reason={result.reason}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },
});