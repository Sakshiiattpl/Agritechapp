import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  MarketplaceDashboard,
} from "../types";

interface Props {
  dashboard: MarketplaceDashboard;
}

export default function MarketplaceHeroCard({
  dashboard,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <AppText style={styles.title}>
            🌾 Farmer Marketplace
          </AppText>

          <AppText style={styles.subtitle}>
            Buy & Sell crops directly with verified buyers.
          </AppText>

          <View style={styles.stats}>
            <View style={styles.item}>
              <Ionicons
                name="leaf"
                size={18}
                color="#2E7D32"
              />

              <AppText style={styles.value}>
                {dashboard.totalProducts}
              </AppText>

              <AppText style={styles.label}>
                Products
              </AppText>
            </View>

            <View style={styles.item}>
              <Ionicons
                name="storefront"
                size={18}
                color="#1976D2"
              />

              <AppText style={styles.value}>
                {dashboard.myListings}
              </AppText>

              <AppText style={styles.label}>
                Listings
              </AppText>
            </View>

            <View style={styles.item}>
              <Ionicons
                name="people"
                size={18}
                color="#8E24AA"
              />

              <AppText style={styles.value}>
                {dashboard.buyers}
              </AppText>

              <AppText style={styles.label}>
                Buyers
              </AppText>
            </View>
          </View>
        </View>

        <View style={styles.orderCircle}>
          <Ionicons
            name="cart"
            size={26}
            color="#FFF"
          />

          <AppText style={styles.orderValue}>
            {dashboard.orders}
          </AppText>

          <AppText style={styles.orderLabel}>
            Orders
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#EAF7EA",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flex: 1,
    marginRight: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
  },

  subtitle: {
    marginTop: 6,
    marginBottom: 18,
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  item: {
    flex: 1,
    alignItems: "center",
  },

  value: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: "800",
  },

  label: {
    marginTop: 4,
    fontSize: 12,
    color: "#666",
  },

  orderCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
  },

  orderValue: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 4,
  },

  orderLabel: {
    color: "#FFF",
    fontSize: 12,
    marginTop: 2,
  },
});