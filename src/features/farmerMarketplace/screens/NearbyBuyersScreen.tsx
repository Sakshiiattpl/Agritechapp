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
  BuyerCard,
} from "../components";

import useMarketplace from "../hooks/useMarketplace";

export default function NearbyBuyersScreen() {
  const {
    refreshing,
    refresh,
    buyers,
  } = useMarketplace();

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppSectionHeader
          title="Nearby Buyers"
        />

        <FlatList
          scrollEnabled={false}
          data={buyers}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <BuyerCard item={item} />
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