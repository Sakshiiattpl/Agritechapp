import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppHeader,
  AppRefreshContainer,
} from "@/components/ui";

import {
  FAQCard,
} from "../components";

import useHelpSupport from "../hooks/useHelpSupport";

export default function FAQScreen() {
  const {
    faqs,
    refreshing,
    refresh,
  } = useHelpSupport();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Frequently Asked Questions"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        {faqs.map((faq) => (
          <FAQCard
            key={faq.id}
            item={faq}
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
});