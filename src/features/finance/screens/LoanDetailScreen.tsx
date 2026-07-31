import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  AppBadge,
  AppButton,
  AppCard,
  AppHeader,
  AppText,
} from "@/components/ui";

import { LOANS } from "../data/finance.data";

export default function LoanDetailScreen() {
  const { id } = useLocalSearchParams();

  const loan = LOANS.find(
    (item) => item.id === id
  );

  if (!loan) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader
          title="Loan Detail"
          showBackButton
        />

        <View style={styles.center}>
          <AppText>Loan not found.</AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Loan Detail"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard style={styles.card}>
          <AppText style={styles.bank}>
            {loan.bank}
          </AppText>

          <AppText style={styles.scheme}>
            {loan.scheme}
          </AppText>

          <View style={styles.badgeRow}>
            <AppBadge
              label={`${loan.interestRate}% Interest`}
              variant="success"
            />
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <InfoRow
            label="Loan Amount"
            value={`₹${loan.amount.toLocaleString()}`}
          />

          <InfoRow
            label="Maximum Amount"
            value={`₹${loan.maxAmount.toLocaleString()}`}
          />

          <InfoRow
            label="Interest Rate"
            value={`${loan.interestRate}%`}
          />

          <InfoRow
            label="Tenure"
            value={`${loan.tenure} Months`}
          />

          <InfoRow
            label="Processing Time"
            value={loan.processingTime}
          />
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Eligibility
          </AppText>

          <AppText>
            {loan.eligibility}
          </AppText>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Description
          </AppText>

          <AppText>
            {loan.description}
          </AppText>
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Required Documents
          </AppText>

          <Bullet text="Aadhaar Card" />
          <Bullet text="PAN Card" />
          <Bullet text="Land Records" />
          <Bullet text="Bank Passbook" />
          <Bullet text="Passport Size Photograph" />
        </AppCard>

        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Benefits
          </AppText>

          <Bullet text="Low interest rate" />
          <Bullet text="Quick approval process" />
          <Bullet text="Flexible repayment" />
          <Bullet text="Government subsidy support" />
        </AppCard>

        <View style={styles.button}>
          <AppButton
            title="Apply Now"
            onPress={() =>
              router.push({
                pathname:
                  "/(farmer)/finance/apply-loan",
                params: {
                  id: loan.id,
                },
              })
            }
          />
        </View>
      </ScrollView>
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
    <View style={styles.infoRow}>
      <AppText>{label}</AppText>

      <AppText style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

function Bullet({
  text,
}: {
  text: string;
}) {
  return (
    <View style={styles.bullet}>
      <AppText>•</AppText>

      <AppText style={styles.bulletText}>
        {text}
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

  card: {
    marginBottom: 18,
  },

  bank: {
    fontSize: 22,
    fontWeight: "700",
  },

  scheme: {
    marginTop: 6,
    color: "#666",
  },

  badgeRow: {
    marginTop: 16,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  value: {
    fontWeight: "700",
    color: "#2E7D32",
  },

  bullet: {
    flexDirection: "row",
    marginBottom: 10,
  },

  bulletText: {
    marginLeft: 8,
    flex: 1,
  },

  button: {
    marginTop: 20,
  },
});