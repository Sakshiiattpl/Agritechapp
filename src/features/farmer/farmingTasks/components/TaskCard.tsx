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

import TaskStatusBadge from "./TaskStatusBadge";

import type {
  FarmingTask,
} from "../types";

interface Props {
  task: FarmingTask;
  onPress?: () => void;
}

export default function TaskCard({
  task,
  onPress,
}: Props) {
  const priorityColor =
    task.priority === "High"
      ? "#E53935"
      : task.priority === "Medium"
      ? "#FB8C00"
      : "#43A047";

  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons
              name={task.icon}
              size={24}
              color="#2E7D32"
            />
          </View>

          <View style={styles.content}>
            <AppText style={styles.title}>
              {task.title}
            </AppText>

            <AppText style={styles.crop}>
              {task.crop}
            </AppText>
          </View>

          <TaskStatusBadge
            status={task.status}
          />
        </View>

        <AppText style={styles.description}>
          {task.description}
        </AppText>

        <View style={styles.footer}>
          <View style={styles.info}>
            <Ionicons
              name="calendar-outline"
              size={16}
              color="#777"
            />

            <AppText style={styles.infoText}>
              {task.date}
            </AppText>
          </View>

          <View style={styles.info}>
            <Ionicons
              name="time-outline"
              size={16}
              color="#777"
            />

            <AppText style={styles.infoText}>
              {task.time}
            </AppText>
          </View>

          <View
            style={[
              styles.priority,
              {
                backgroundColor: `${priorityColor}20`,
              },
            ]}
          >
            <AppText
              style={[
                styles.priorityText,
                {
                  color: priorityColor,
                },
              ]}
            >
              {task.priority}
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
    padding: 18,
    borderRadius: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginHorizontal: 14,
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
  },

  crop: {
    marginTop: 4,
    fontSize: 13,
    color: "#777",
  },

  description: {
    marginTop: 14,
    color: "#666",
    lineHeight: 20,
    fontSize: 14,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
  },

  info: {
    flexDirection: "row",
    alignItems: "center",
  },

  infoText: {
    marginLeft: 6,
    fontSize: 13,
    color: "#666",
  },

  priority: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
  },

  priorityText: {
    fontSize: 12,
    fontWeight: "700",
  },
});