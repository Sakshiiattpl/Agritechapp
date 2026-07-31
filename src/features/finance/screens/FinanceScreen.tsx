import React from "react";

import {
  FlatList,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppCard,
  AppGrid,
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  BankCard,
  LoanCard,
  LoanStatCard,
} from "../components";

import useFinance from "../hooks/useFinance";

export default function FinanceScreen() {
  const {
    refreshing,
    refresh,

    statistics,

    categories,

    loans,

    banks,

    selectedCategory,
    setSelectedCategory,
  } = useFinance();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Finance & Crop Loans"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppText style={styles.heading}>
          Dashboard
        </AppText>

        <AppGrid>
          {statistics.map((item) => (
            <LoanStatCard
              key={item.id}
              item={item}
            />
          ))}
        </AppGrid>

        <AppText style={styles.heading}>
          Loan Categories
        </AppText>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AppCard
              style={[
                styles.category,
                selectedCategory === item.title &&
                  styles.activeCategory,
              ]}
              onPress={() =>
                setSelectedCategory(item.title)
              }
            >
              <AppText
                style={{
                  fontWeight: "700",
                }}
              >
                {item.title}
              </AppText>
            </AppCard>
          )}
        />

        <AppText style={styles.heading}>
          Available Loan Schemes
        </AppText>

        {loans.map((loan) => (
          <LoanCard
            key={loan.id}
            loan={loan}
            onPress={() =>
              router.push({
                pathname:
                  "/(farmer)/finance/loan-detail",
                params: {
                  id: loan.id,
                },
              })
            }
          />
        ))}

        <AppText style={styles.heading}>
          Partner Banks
        </AppText>

        {banks.map((bank) => (
          <BankCard
            key={bank.id}
            bank={bank}
          />
        ))}
      </AppRefreshContainer>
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

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 22,
    marginBottom: 14,
  },

  category: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
  },

  activeCategory: {
    borderWidth: 2,
    borderColor: "#2E7D32",
  },
});