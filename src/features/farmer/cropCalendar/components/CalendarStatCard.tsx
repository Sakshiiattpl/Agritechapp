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
  CalendarStatistic,
} from "../types";

interface Props {
  item: CalendarStatistic;
}

export default function CalendarStatCard({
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
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
  },

  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  value: {
    fontSize: 22,
    fontWeight: "800",
  },

  title: {
    fontSize: 13,
    color: "#757575",
    marginTop: 4,
    textAlign: "center",
  },
});