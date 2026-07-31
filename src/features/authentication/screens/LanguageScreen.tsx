import React from "react";
import { SafeAreaView, StyleSheet, View, FlatList, Platform } from "react-native";

import { AppButton, AppText } from "@/components/ui";

import { LanguageCard } from "../components";

import { useLanguage } from "../hooks";
import Screen from "@/components/ui/layout/Screen";

export default function LanguageScreen() {
  const { languages, selected, setSelected, onContinue } = useLanguage();

  return (

       <Screen>

    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header stays fixed — only the list below scrolls */}
        <View style={styles.header}>
          <AppText style={styles.title}>Choose Your</AppText>
          <AppText style={styles.title}>Preferred Language</AppText>

          <AppText style={styles.subtitle}>
            You can always change this later{"\n"}from settings.
          </AppText>
        </View>

        <FlatList
          data={languages}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <LanguageCard
              language={item}
              selected={selected === item.id}
              onPress={() => setSelected(item.id)}
            />
          )}
        />

        {/* Button pinned to the bottom, outside the scroll area */}
        <View style={styles.footer}>
          <AppButton
            title="Continue"
            onPress={onContinue}
            style={styles.button}
          />
        </View>
      </View>
    </SafeAreaView>
       </Screen>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },

  header: {
    marginBottom: 8,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 34,
  },

  subtitle: {
    marginTop: 12,
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },

  list: {
    flex: 1,
    marginTop: 20,
  },

  listContent: {
    paddingBottom: 16,
    gap: 12,
  },

  footer: {
    paddingBottom: Platform.OS === "ios" ? 8 : 20,
    paddingTop: 8,
  },

  button: {
    borderRadius: 16,
    height: 56,
  },
});