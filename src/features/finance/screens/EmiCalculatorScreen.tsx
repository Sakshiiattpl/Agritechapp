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
  EMIResultCard,
} from "../components";

import type {
  EMIResult,
} from "../types";

export default function EmiCalculatorScreen() {
  const [loanAmount, setLoanAmount] =
    useState("100000");

  const [interestRate, setInterestRate] =
    useState("7");

  const [tenure, setTenure] =
    useState("24");

  const [result, setResult] =
    useState<EMIResult | null>(null);

  const calculate = () => {
    const P = Number(loanAmount);
    const annualRate = Number(interestRate);
    const N = Number(tenure);

    if (!P || !annualRate || !N) {
      return;
    }

    const R = annualRate / 12 / 100;

    const emi =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    const totalAmount = emi * N;

    const totalInterest =
      totalAmount - P;

    setResult({
      loanAmount: P,
      interestRate: annualRate,
      tenure: N,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalAmount: Math.round(totalAmount),
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="EMI Calculator"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
      >
        <AppCard>
          <AppInput
            label="Loan Amount"
            keyboardType="numeric"
            value={loanAmount}
            onChangeText={setLoanAmount}
          />

          <AppInput
            label="Interest Rate (%)"
            keyboardType="numeric"
            value={interestRate}
            onChangeText={setInterestRate}
          />

          <AppInput
            label="Tenure (Months)"
            keyboardType="numeric"
            value={tenure}
            onChangeText={setTenure}
          />

          <AppButton
            title="Calculate EMI"
            onPress={calculate}
          />
        </AppCard>

        {result && (
          <EMIResultCard
            result={result}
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