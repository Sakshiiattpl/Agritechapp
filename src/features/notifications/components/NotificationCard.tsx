import React from "react";

import {
  Pressable,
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
  NotificationItem,
} from "../types";

interface Props {
  item: NotificationItem;
  onPress: () => void;
}

export default function NotificationCard({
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
                backgroundColor:
                  `${item.color}20`,
              },
            ]}
          >
            <Ionicons
              name={item.icon}
              size={24}
              color={item.color}
            />
          </View>

          <View style={styles.content}>
            <View style={styles.header}>
              <AppText style={styles.title}>
                {item.title}
              </AppText>

              {!item.read && (
                <View
                  style={styles.dot}
                />
              )}
            </View>

            <AppText
              style={styles.message}
              numberOfLines={2}
            >
              {item.message}
            </AppText>

            <AppText style={styles.time}>
              {item.date} • {item.time}
            </AppText>
          </View>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
  },

  message: {
    marginTop: 6,
    color: "#666",
  },

  time: {
    marginTop: 8,
    color: "#999",
    fontSize: 12,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#E53935",
  },
});