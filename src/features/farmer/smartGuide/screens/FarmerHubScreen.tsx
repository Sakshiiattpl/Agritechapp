import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import {
  AppContainer,
  AppHeader,
} from "@/components/ui";

import {
  FarmerHubCard,
} from "../components";

import {
  SMART_GUIDE_MENU,
} from "../data/smartGuide.data";

export default function FarmerHubScreen() {
  return (
    <AppContainer>
      <AppHeader
        title="Smart Farming Guide"
        showBackButton
      />

      <FlatList
        data={SMART_GUIDE_MENU}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <FarmerHubCard
            item={item}
            onPress={() => router.push(item.route as never)}
          />
        )}
      />
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },

  row: {
    justifyContent: "space-between",
  },
});