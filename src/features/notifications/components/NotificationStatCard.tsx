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
  NotificationStatistic,
} from "../types";

interface Props {
  item: NotificationStatistic;
}

export default function NotificationStatCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View
        style={[
          styles.icon,
          {
            backgroundColor:
              `${item.color}20`,
          },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={22}
          color={item.color}
        />
      </View>

      <AppText style={styles.value}>
        {item.value}
      </AppText>

      <AppText style={styles.title}>
        {item.title}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    padding: 18,
    alignItems: "center",
  },

  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  value: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: "700",
  },

  title: {
    marginTop: 4,
    color: "#666",
  },
});