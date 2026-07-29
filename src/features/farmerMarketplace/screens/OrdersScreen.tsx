import React from "react";

import {
  FlatList,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppEmptyState,
  AppRefreshContainer,
  AppSectionHeader,
} from "@/components/ui";

import {
  OrderCard,
} from "../components";

import useMarketplace from "../hooks/useMarketplace";

import type {
  Order,
} from "../types";

export default function OrdersScreen() {
  const {
    refreshing,
    refresh,
    orders,
  } = useMarketplace();

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppSectionHeader
          title="My Orders"
          subtitle="Track all marketplace orders"
        />

        {orders.length === 0 ? (
          <AppEmptyState
            icon="receipt-outline"
            title="No Orders"
            description="Your orders will appear here."
          />
        ) : (
          <FlatList
            scrollEnabled={false}
            data={orders}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <OrderCard
                item={item}
                onPress={() =>
                  router.push({
                    pathname:
                      "/(farmer)/marketplace/order-detail",
                    params: {
                      id: item.id,
                    },
                  })
                }
              />
            )}
          />
        )}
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