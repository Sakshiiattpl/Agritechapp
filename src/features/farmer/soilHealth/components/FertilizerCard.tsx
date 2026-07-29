import React from "react";

import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppCard, AppText } from "@/components/ui";

interface Props {
  name: string;
  quantity: string;
  description: string;
}

export default function FertilizerCard({ name, quantity, description }: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Ionicons name="flask" size={18} color="#1565C0" />
        </View>

        <View style={styles.info}>
          <AppText style={styles.name}>{name}</AppText>
          <AppText style={styles.quantity}>{quantity}</AppText>
        </View>
      </View>

      <AppText style={styles.description}>{description}</AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
  },
  quantity: {
    fontSize: 12,
    color: "#8A8A8A",
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    color: "#3A3A3A",
  },
});
