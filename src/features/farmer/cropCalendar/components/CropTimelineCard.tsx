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
  CropStage,
} from "../types";

interface Props {
    item: CropStage;
    onPress?: () => void;
}

export default function CropTimelineCard({
  item, onPress
}: Props) {
  return (
    <Pressable onPress={onPress}>
    <AppCard style={styles.card}>
      <View style={styles.left}>
        <View
          style={[
            styles.circle,
            {
              backgroundColor:
                item.completed
                  ? "#2E7D32"
                  : "#E0E0E0",
            },
          ]}
        >
          <Ionicons
            name={
              item.completed
                ? "checkmark"
                : "ellipse"
            }
            size={16}
            color="#FFF"
          />
        </View>

        <View style={styles.info}>
          <AppText style={styles.title}>
            {item.title}
          </AppText>

          <AppText style={styles.month}>
            {item.month}
          </AppText>
        </View>
      </View>

      <AppText
        style={[
          styles.status,
          {
            color: item.completed
              ? "#2E7D32"
              : "#FB8C00",
          },
        ]}
      >
        {item.completed
          ? "Completed"
          : "Upcoming"}
      </AppText>
    </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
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

  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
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

  month: {
    marginTop: 3,
    color: "#757575",
    fontSize: 13,
  },

  status: {
    fontWeight: "700",
    fontSize: 13,
  },
});