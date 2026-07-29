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
  WarehouseCard,
} from "../components";

import useMarketplace from "../hooks/useMarketplace";

export default function WarehouseScreen() {
  const {
    refreshing,
    refresh,
    warehouses,
  } = useMarketplace();

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppSectionHeader
          title="Warehouses"
        />

        <FlatList
          scrollEnabled={false}
          data={warehouses}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <WarehouseCard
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