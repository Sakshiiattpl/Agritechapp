import React, { useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Alert,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
} from "@/components/ui";

import { LOANS } from "../data/finance.data";

export default function ApplyLoanScreen() {
  const { id } = useLocalSearchParams();

  const loan = LOANS.find(
    (item) => item.id === id
  );

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [amount, setAmount] = useState("");
  const [land, setLand] = useState("");
  const [purpose, setPurpose] = useState("");
  const [remarks, setRemarks] = useState("");

  if (!loan) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader
          title="Apply Loan"
          showBackButton
        />

        <View style={styles.center}>
          <AppText>
            Loan not found.
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  const submit = () => {
    if (
      !name ||
      !mobile ||
      !amount ||
      !purpose
    ) {
      Alert.alert(
        "Validation",
        "Please fill all required fields."
      );
      return;
    }

    Alert.alert(
      "Success",
      "Loan application submitted successfully.",
      [
        {
          text: "OK",
          onPress: () =>
            router.replace(
              "/(farmer)/finance/loan-history"
            ),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Apply Loan"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard style={styles.loanCard}>
          <AppText style={styles.bank}>
            {loan.bank}
          </AppText>

          <AppText>
            {loan.scheme}
          </AppText>

          <AppText style={styles.amount}>
            Maximum Loan

          </AppText>

          <AppText style={styles.maxAmount}>
            ₹{loan.maxAmount.toLocaleString()}
          </AppText>
        </AppCard>

        <AppCard>
          <AppInput
            label="Applicant Name *"
            value={name}
            onChangeText={setName}
            placeholder="Enter full name"
          />

          <AppInput
            label="Mobile Number *"
            value={mobile}
            onChangeText={setMobile}
            keyboardType="phone-pad"
            placeholder="9876543210"
          />

          <AppInput
            label="Required Loan Amount *"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="100000"
          />

          <AppInput
            label="Land Holding (Acres)"
            value={land}
            onChangeText={setLand}
            keyboardType="numeric"
            placeholder="5"
          />

          <AppInput
            label="Purpose of Loan *"
            value={purpose}
            onChangeText={setPurpose}
            placeholder="Crop cultivation"
          />

          <AppInput
            label="Remarks"
            value={remarks}
            onChangeText={setRemarks}
            multiline
            numberOfLines={4}
            placeholder="Additional details"
          />
        </AppCard>

        <AppCard style={styles.summary}>
          <AppText style={styles.summaryTitle}>
            Application Summary
          </AppText>

          <SummaryRow
            label="Bank"
            value={loan.bank}
          />

          <SummaryRow
            label="Scheme"
            value={loan.scheme}
          />

          <SummaryRow
            label="Interest"
            value={`${loan.interestRate}%`}
          />

          <SummaryRow
            label="Tenure"
            value={`${loan.tenure} Months`}
          />
        </AppCard>

        <View style={styles.button}>
          <AppButton
            title="Submit Application"
            onPress={submit}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <AppText>{label}</AppText>

      <AppText style={styles.rowValue}>
        {value}
      </AppText>
    </View>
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

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loanCard: {
    marginBottom: 18,
  },

  bank: {
    fontSize: 20,
    fontWeight: "700",
  },

  amount: {
    marginTop: 12,
    color: "#666",
  },

  maxAmount: {
    marginTop: 6,
    fontSize: 24,
    fontWeight: "700",
    color: "#2E7D32",
  },

  summary: {
    marginTop: 20,
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  rowValue: {
    fontWeight: "700",
  },

  button: {
    marginTop: 24,
  },
});