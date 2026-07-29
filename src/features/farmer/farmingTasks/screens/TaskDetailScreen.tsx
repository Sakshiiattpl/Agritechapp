import React from "react";

import {
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppButton,
  AppContainer,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  TaskActionCard,
  TaskDetailCard,
} from "../components";

import useFarmingTasks from "../hooks/useFarmingTasks";
import { useLocalSearchParams } from "expo-router";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{
  id: string;
}>();

const {
  tasks,
  actions,
} = useFarmingTasks();

const task = tasks.find(
  (item) => item.id === id
);

  if (!task) {
    return (
      <AppContainer>
        <AppHeader
          title="Task Details"
          onBack={() => router.back()}
        />

        <View style={styles.emptyContainer}>
          <AppText style={styles.emptyTitle}>
            No Task Selected
          </AppText>

          <AppText style={styles.emptySubtitle}>
            Please select a farming task to
            view its details.
          </AppText>

          <AppButton
            title="Go Back"
            onPress={() => router.back()}
            style={styles.button}
          />
        </View>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <AppHeader
        title="Task Details"
        onBack={() => router.back()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        <TaskDetailCard
  task={task}
/>
        <AppText style={styles.sectionTitle}>
          Quick Actions
        </AppText>

        {actions.map((action) => (
          <TaskActionCard
            key={action.id}
            action={action}
          />
        ))}

        <AppButton
          title="Mark as Completed"
          onPress={() => {}}
          style={styles.completeButton}
        />

        <View style={styles.bottomSpace} />
      </ScrollView>
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },

  emptySubtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },

  button: {
    minWidth: 180,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 14,
  },

  completeButton: {
    marginTop: 24,
  },

  bottomSpace: {
    height: 30,
  },
});