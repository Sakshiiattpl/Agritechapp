import React from "react";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppCard, AppText } from "@/components/ui";
import type { Buyer } from "../types";

interface Props {
  item: Buyer;
}

export default function BuyerCard({ item }: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <Ionicons
          name="business"
          size={40}
          color="#2E7D32"
        />

        <View style={{ flex: 1 }}>
          <AppText style={styles.title}>
            {item.name}
          </AppText>

          <AppText>{item.location}</AppText>

          <AppText>
            ⭐ {item.rating}
          </AppText>
        </View>

        {item.verified && (
          <Ionicons
            name="checkmark-circle"
            color="#2E7D32"
            size={22}
          />
        )}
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
    alignItems: "center",
    gap: 14,
  },
  title: {
    fontWeight: "700",
    fontSize: 16,
  },
});