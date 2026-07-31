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
  Bank,
} from "../types";

interface Props {
  bank: Bank;
}

export default function BankCard({
  bank,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.logo}>
          <Ionicons
            name="business"
            size={36}
            color="#1976D2"
          />
        </View>

        <View style={{ flex: 1 }}>
          <AppText style={styles.name}>
            {bank.name}
          </AppText>

          <AppText>
            ⭐ {bank.rating}
          </AppText>

          <AppText>
            {bank.branches.toLocaleString()} Branches
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 4,
  },
});