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
  TaskDashboard,
} from "../types";

interface Props {
  dashboard: TaskDashboard;
}

export default function TaskHeroCard({
  dashboard,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <AppText style={styles.title}>
            🌾 Farming Tasks
          </AppText>

          <AppText style={styles.subtitle}>
            Complete today's activities on time
          </AppText>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Ionicons
                name="clipboard"
                size={18}
                color="#2E7D32"
              />

              <AppText style={styles.value}>
                {dashboard.totalTasks}
              </AppText>

              <AppText style={styles.label}>
                Total
              </AppText>
            </View>

            <View style={styles.stat}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color="#43A047"
              />

              <AppText style={styles.value}>
                {dashboard.completedTasks}
              </AppText>

              <AppText style={styles.label}>
                Done
              </AppText>
            </View>

            <View style={styles.stat}>
              <Ionicons
                name="time"
                size={18}
                color="#FB8C00"
              />

              <AppText style={styles.value}>
                {dashboard.pendingTasks}
              </AppText>

              <AppText style={styles.label}>
                Pending
              </AppText>
            </View>
          </View>
        </View>

        <View style={styles.progressCircle}>
          <AppText style={styles.progressValue}>
            {dashboard.progress}%
          </AppText>

          <AppText style={styles.progressLabel}>
            Progress
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#EAF7EA",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flex: 1,
    marginRight: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
    marginBottom: 18,
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  stat: {
    alignItems: "center",
    flex: 1,
  },

  value: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 6,
  },

  label: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },

  progressCircle: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
  },

  progressValue: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
  },

  progressLabel: {
    color: "#FFF",
    fontSize: 12,
    marginTop: 2,
  },
});