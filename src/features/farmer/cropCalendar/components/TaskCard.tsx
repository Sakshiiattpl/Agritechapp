import React from "react";
import { Pressable } from "react-native";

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
  FarmingTask,
} from "../types";

interface Props {
  item: FarmingTask;
  onPress?: () => void;
}

const STATUS_COLOR: Record<string, string> = {
  Pending: "#FB8C00",
  Completed: "#2E7D32",
  Missed: "#C62828",
};

export default function TaskCard({
  item, onPress
}: Props) {
  const color =
    STATUS_COLOR[item.status] ??
    "#2E7D32";

  return (
    <Pressable onPress={onPress}>
    <AppCard style={styles.card}>
      <View style={styles.left}>
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor:
                `${color}20`,
            },
          ]}
        >
          <Ionicons
            name="checkmark-circle"
            size={22}
            color={color}
          />
        </View>

        <View style={styles.info}>
          <AppText style={styles.title}>
            {item.title}
          </AppText>

          <AppText style={styles.desc}>
            {item.description}
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.badge,
          {
            backgroundColor:
              `${color}20`,
          },
        ]}
      >
        <AppText
          style={[
            styles.badgeText,
            {
              color,
            },
          ]}
        >
          {item.status}
        </AppText>
      </View>
    </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    padding: 18,
    marginBottom: 14,
    borderRadius: 18,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
  },

  desc: {
    fontSize: 13,
    color: "#757575",
    marginTop: 4,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
});