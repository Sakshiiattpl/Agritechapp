import React from "react";

import {
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppBadge,
  AppCard,
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import useFinance from "../hooks/useFinance";

export default function LoanHistoryScreen() {
  const {
    history,
    refreshing,
    refresh,
  } = useFinance();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Loan History"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        {history.length === 0 ? (
          <View style={styles.empty}>
            <AppText>No loan history found.</AppText>
          </View>
        ) : (
          history.map((loan) => (
            <AppCard
              key={loan.id}
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname:
                    "/(farmer)/finance/loan-detail",
                  params: {
                    id: loan.id,
                  },
                })
              }
            >
              <View style={styles.header}>
                <View style={{ flex: 1 }}>
                  <AppText style={styles.bank}>
                    {loan.bank}
                  </AppText>

                  <AppText>
                    {loan.loanNumber}
                  </AppText>
                </View>

                <AppBadge
                  label={loan.status}
                  variant={
                    loan.status === "Active"
                      ? "success"
                      : loan.status ===
                        "Pending"
                      ? "warning"
                      : "info"
                  }
                />
              </View>

              <InfoRow
                label="Loan Amount"
                value={`₹${loan.amount.toLocaleString()}`}
              />

              <InfoRow
                label="Monthly EMI"
                value={`₹${loan.emi.toLocaleString()}`}
              />

              <InfoRow
                label="Start Date"
                value={loan.startDate}
              />

              <InfoRow
                label="End Date"
                value={loan.endDate}
              />
            </AppCard>
          ))
        )}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

function InfoRow({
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 80,
  },

  card: {
    marginBottom: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  bank: {
    fontSize: 18,
    fontWeight: "700",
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