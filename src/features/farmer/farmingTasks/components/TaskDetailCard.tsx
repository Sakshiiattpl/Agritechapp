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

import TaskStatusBadge from "./TaskStatusBadge";

import type {
  FarmingTask,
} from "../types";

interface Props {
  task: FarmingTask;
}

export default function TaskDetailCard({
  task,
}: Props) {
  const priorityColor =
    task.priority === "High"
      ? "#E53935"
      : task.priority === "Medium"
      ? "#FB8C00"
      : "#43A047";

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons
            name={task.icon}
            size={32}
            color="#2E7D32"
          />
        </View>

        <View style={styles.headerContent}>
          <AppText style={styles.title}>
            {task.title}
          </AppText>

          <AppText style={styles.crop}>
            {task.crop}
          </AppText>
        </View>
      </View>

      <View style={styles.section}>
        <AppText style={styles.sectionTitle}>
          Description
        </AppText>

        <AppText style={styles.description}>
          {task.description}
        </AppText>
      </View>

      <View style={styles.infoRow}>
        <Ionicons
          name="calendar-outline"
          size={20}
          color="#666"
        />

        <AppText style={styles.infoText}>
          {task.date}
        </AppText>
      </View>

      <View style={styles.infoRow}>
        <Ionicons
          name="time-outline"
          size={20}
          color="#666"
        />

        <AppText style={styles.infoText}>
          {task.time}
        </AppText>
      </View>

      <View style={styles.infoRow}>
        <Ionicons
          name="leaf-outline"
          size={20}
          color="#666"
        />

        <AppText style={styles.infoText}>
          {task.category}
        </AppText>
      </View>

      <View style={styles.footer}>
        <View
          style={[
            styles.priorityBadge,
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
            {task.priority} Priority
          </AppText>
        </View>

        <TaskStatusBadge
          status={task.status}
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  headerContent: {
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
  },

  crop: {
    marginTop: 4,
    fontSize: 15,
    color: "#666",
  },

  section: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#666",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  infoText: {
    marginLeft: 10,
    fontSize: 15,
    color: "#444",
  },

  footer: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  priorityBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },

  priorityText: {
    fontSize: 13,
    fontWeight: "700",
  },
});