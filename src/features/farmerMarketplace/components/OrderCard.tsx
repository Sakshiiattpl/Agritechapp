import React from "react";
import { StyleSheet, View } from "react-native";
import { AppCard, AppText } from "@/components/ui";
import type { Order } from "../types";
import {
  Pressable,
 
} from "react-native";

interface Props {
  item: Order;
  onPress?: () => void;
}

export default function OrderCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <AppText style={styles.title}>
          {item.product}
        </AppText>

        <AppText>
          Buyer: {item.buyer}
        </AppText>

        <View style={styles.row}>
          <AppText>
            ₹{item.amount}
          </AppText>

          <AppText style={styles.status}>
            {item.status}
          </AppText>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    padding: 16,
  },
  title: {
    fontWeight: "700",
    marginBottom: 8,
  },
  row: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  status: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});