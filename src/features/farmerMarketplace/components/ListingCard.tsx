import React from "react";
import { StyleSheet, View } from "react-native";
import { AppCard, AppText } from "@/components/ui";
import type { Listing } from "../types";

interface Props {
  item: Listing;
}

export default function ListingCard({ item }: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View>
          <AppText style={styles.crop}>
            {item.crop}
          </AppText>

          <AppText>
            {item.quantity}
          </AppText>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <AppText style={styles.price}>
            ₹{item.price}
          </AppText>

          <AppText>{item.status}</AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  crop: {
    fontWeight: "700",
    fontSize: 16,
  },
  price: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});