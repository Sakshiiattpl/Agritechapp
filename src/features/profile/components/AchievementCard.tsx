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

import type {
  Achievement,
} from "../types";

interface Props {
  item: Achievement;
}

export default function AchievementCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons
          name={item.icon}
          size={30}
          color="#F9A825"
        />
      </View>

      <View style={styles.content}>
        <AppText style={styles.title}>
          {item.title}
        </AppText>

        <AppText style={styles.description}>
          {item.description}
        </AppText>

        <AppText style={styles.date}>
          {item.date}
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginBottom: 16,
    alignItems: "center",
  },

  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFF8E1",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginLeft: 16,
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
  },

  description: {
    marginTop: 4,
    color: "#666",
  },

  date: {
    marginTop: 8,
    color: "#999",
    fontSize: 12,
  },
});