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

import { MarketPrice } from "../types";

interface Props {
  item: MarketPrice;
}

export default function MarketPriceCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.left}>
        <AppText style={styles.crop}>
          {item.crop}
        </AppText>

        <AppText>
          {item.market}
        </AppText>
      </View>

      <View style={styles.right}>
        <AppText style={styles.price}>
          ₹{item.price}
        </AppText>

        <Ionicons
          name={
            item.trend === "up"
              ? "trending-up"
              : item.trend === "down"
              ? "trending-down"
              : "remove"
          }
          size={22}
          color="#2E7D32"
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    padding: 18,
  },

  left: {},

  crop: {
    fontSize: 17,
    fontWeight: "700",
  },

  right: {
    alignItems: "flex-end",
  },

  price: {
    fontSize: 18,
    fontWeight: "700",
  },
});