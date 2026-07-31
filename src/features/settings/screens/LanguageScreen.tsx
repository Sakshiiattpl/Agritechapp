import React, { useState } from "react";

import {
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import useSettings from "../hooks/useSettings";

export default function LanguageScreen() {
  const {
    languages,
    refreshing,
    refresh,
  } = useSettings();

  const [selected, setSelected] = useState(
    languages.find((l) => l.selected)?.id ?? "1"
  );

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Language"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppCard>
          {languages.map((language, index) => (
            <TouchableOpacity
              key={language.id}
              style={styles.row}
              activeOpacity={0.8}
              onPress={() => setSelected(language.id)}
            >
              <View style={styles.left}>
                <AppText style={styles.name}>
                  {language.name}
                </AppText>

                <AppText style={styles.code}>
                  {language.code.toUpperCase()}
                </AppText>
              </View>

              {selected === language.id && (
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color="#2E7D32"
                />
              )}

              {index !== languages.length - 1 && (
                <View style={styles.divider} />
              )}
            </TouchableOpacity>
          ))}
        </AppCard>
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
  },

  row: {
    paddingVertical: 18,
  },

  left: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  code: {
    color: "#777",
  },

  divider: {
    marginTop: 18,
    height: 1,
    backgroundColor: "#ECECEC",
  },
});