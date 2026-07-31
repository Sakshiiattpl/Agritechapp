import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  title: string;
  items: string[];
  color?: string;
}

export default function EligibilityCard({
  title,
  items,
  color = "#2E7D32",
}: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>
        {title}
      </AppText>

      {items.map((item, index) => (
        <View
          key={index}
          style={styles.row}
        >
          <Ionicons
            name="checkmark-circle"
            size={18}
            color={color}
          />

          <AppText style={styles.text}>
            {item}
          </AppText>
        </View>
      ))}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 14,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  text: {
    marginLeft: 10,
    flex: 1,
  },
});