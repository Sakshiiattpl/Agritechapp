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
  TransportCard,
} from "../components";

import useMarketplace from "../hooks/useMarketplace";

export default function TransportScreen() {
  const {
    refreshing,
    refresh,
    transports,
  } = useMarketplace();

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppSectionHeader
          title="Transport Services"
        />

        <FlatList
          scrollEnabled={false}
          data={transports}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <TransportCard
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