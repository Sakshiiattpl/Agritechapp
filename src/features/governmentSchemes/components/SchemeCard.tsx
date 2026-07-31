import React from "react";

import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppBadge,
  AppText,
} from "@/components/ui";

import type {
  GovernmentScheme,
} from "../types";

interface Props {
  item: GovernmentScheme;
  onPress: () => void;
}

export default function SchemeCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.row}>
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor: `${item.color}20`,
              },
            ]}
          >
            <Ionicons
              name={item.icon}
              size={28}
              color={item.color}
            />
          </View>

          <View style={styles.content}>
            <View style={styles.header}>
              <AppText style={styles.title}>
                {item.title}
              </AppText>

              <AppBadge
  label={item.status}
  variant={
    item.status === "Open"
      ? "success"
      : "error"
  }
/>
            </View>

            <AppText style={styles.category}>
              {item.category}
            </AppText>

            <AppText
              numberOfLines={2}
              style={styles.description}
            >
              {item.description}
            </AppText>

            <AppText style={styles.date}>
              Last Date : {item.lastDate}
            </AppText>
          </View>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },

  row: {
    flexDirection: "row",
  },

  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    marginRight: 10,
  },

  category: {
    marginTop: 4,
    color: "#2E7D32",
    fontWeight: "600",
  },

  description: {
    marginTop: 8,
    color: "#666",
  },

  date: {
    marginTop: 10,
    fontSize: 13,
    color: "#999",
  },
});