import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from "react-native";

import {
  useLocalSearchParams,
} from "expo-router";

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  EligibilityCard,
} from "../components";

import {
  GOVERNMENT_SCHEMES,
} from "../data/schemes.data";

export default function SchemeDetailScreen() {
  const { id } =
    useLocalSearchParams();

  const scheme =
    GOVERNMENT_SCHEMES.find(
      (item) =>
        item.id === id
    );

  if (!scheme) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader
          title="Scheme Detail"
          showBackButton
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={scheme.title}
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
      >
        <AppCard>
          <AppText style={styles.description}>
            {scheme.description}
          </AppText>

          <AppText style={styles.date}>
            Last Date :
            {" "}
            {scheme.lastDate}
          </AppText>

          <AppText style={styles.status}>
            Status :
            {" "}
            {scheme.status}
          </AppText>
        </AppCard>

        <EligibilityCard
          title="Benefits"
          items={scheme.benefits}
        />

        <EligibilityCard
          title="Eligibility"
          items={scheme.eligibility}
        />

        <EligibilityCard
          title="Required Documents"
          items={scheme.documents}
        />

        <AppButton
          title="Apply Now"
          onPress={() => {}}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F7F8FA",
    },

    content: {
      padding: 20,
      paddingBottom: 40,
    },

    description: {
      lineHeight: 24,
      color: "#555",
    },

    date: {
      marginTop: 16,
      fontWeight: "600",
    },

    status: {
      marginTop: 8,
      fontWeight: "600",
      color: "#2E7D32",
    },
  });