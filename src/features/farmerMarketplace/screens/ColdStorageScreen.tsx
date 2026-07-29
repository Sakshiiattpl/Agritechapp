import React from "react";

import {
  FlatList,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppRefreshContainer,
  AppSectionHeader,
} from "@/components/ui";

import {
  ColdStorageCard,
} from "../components";

import useMarketplace from "../hooks/useMarketplace";

export default function ColdStorageScreen() {
  const {
    refreshing,
    refresh,
    coldStorages,
  } = useMarketplace();

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppSectionHeader
          title="Cold Storages"
        />

        <FlatList
          scrollEnabled={false}
          data={coldStorages}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <ColdStorageCard
              item={item}
            />
          )}
        />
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
});