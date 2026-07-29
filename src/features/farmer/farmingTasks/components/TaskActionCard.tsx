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
  TaskAction,
} from "../types";

interface Props {
  action: TaskAction;

  onPress?: () => void;
}

export default function TaskActionCard({
  action,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{
        color: "#EEEEEE",
      }}
    >
      <AppCard style={styles.card}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: `${action.color}20`,
            },
          ]}
        >
          <Ionicons
            name={action.icon}
            size={26}
            color={action.color}
          />
        </View>

        <AppText style={styles.title}>
          {action.title}
        </AppText>

        <Ionicons
          name="chevron-forward"
          size={18}
          color="#9E9E9E"
          style={styles.arrow}
        />
      </AppCard>
    </Pressable>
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

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  arrow: {
    marginLeft: 8,
  },
});