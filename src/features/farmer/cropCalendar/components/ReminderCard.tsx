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
  Reminder,
} from "../types";

interface Props {
  item: Reminder;
}

export default function ReminderCard({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.icon}>
        <Ionicons
          name="notifications"
          size={22}
          color="#FB8C00"
        />
      </View>

      <View style={styles.content}>
        <AppText style={styles.title}>
          {item.title}
        </AppText>

        <AppText style={styles.time}>
          {item.date}
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
  },

  time: {
    marginTop: 4,
    color: "#757575",
    fontSize: 13,
  },
});