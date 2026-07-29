import React from "react";

import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppContainer,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  TaskActionCard,
  TaskCard,
  TaskEmptyState,
  TaskFilterChip,
  TaskHeroCard,
  TaskStatisticCard,
} from "../components";

import useFarmingTasks from "../hooks/useFarmingTasks";

export default function FarmingTasksScreen() {
  const {
    loading,
    refreshing,
    refresh,

    dashboard,

    statistics,

    categories,

    filters,

    tasks,

    reminders,

    actions,

    selectedCategory,
    setSelectedCategory,

    selectedFilter,
    setSelectedFilter,

    setSelectedTask,
  } = useFarmingTasks();

  if (loading || !dashboard) {
    return (
      <AppContainer>
        <AppHeader title="Farming Tasks" />
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <AppHeader title="Farming Tasks" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
          />
        }
      >
        <TaskHeroCard dashboard={dashboard} />

        <FlatList
          horizontal
          data={statistics}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statistics}
          renderItem={({ item }) => (
            <TaskStatisticCard item={item} />
          )}
        />

        <AppText style={styles.sectionTitle}>
          Categories
        </AppText>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          <TaskFilterChip
            title="All"
            selected={selectedCategory === "All"}
            onPress={() =>
              setSelectedCategory("All")
            }
          />

          {categories.map((item) => (
            <TaskFilterChip
              key={item.id}
              title={item.title}
              selected={
                selectedCategory === item.title
              }
              onPress={() =>
                setSelectedCategory(item.title)
              }
            />
          ))}
        </ScrollView>

        <AppText style={styles.sectionTitle}>
          Status
        </AppText>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {filters.map((item) => (
            <TaskFilterChip
              key={item.id}
              title={item.title}
              selected={
                selectedFilter === item.value
              }
              onPress={() =>
                setSelectedFilter(item.value)
              }
            />
          ))}
        </ScrollView>

        <AppText style={styles.sectionTitle}>
          Today's Tasks
        </AppText>

        {tasks.length === 0 ? (
          <TaskEmptyState
            onPress={refresh}
          />
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onPress={() => {
                setSelectedTask(task);

               router.push({
  pathname: "/(farmer)/farmingTasks/[id]",
  params: {
    id: task.id,
  },
});
              }}
            />
          ))
        )}

        {reminders.length > 0 && (
          <>
            <AppText style={styles.sectionTitle}>
              Reminders
            </AppText>

            {reminders.map((item) => (
              <View
                key={item.id}
                style={styles.reminder}
              >
                <AppText style={styles.reminderTitle}>
                  {item.title}
                </AppText>

                <AppText
                  style={styles.reminderSubtitle}
                >
                  {item.subtitle}
                </AppText>

                <AppText style={styles.reminderDate}>
                  {item.date}
                </AppText>
              </View>
            ))}
          </>
        )}

        {actions.length > 0 && (
          <>
            <AppText style={styles.sectionTitle}>
              Quick Actions
            </AppText>

            {actions.map((action) => (
              <TaskActionCard
                key={action.id}
                action={action}
              />
            ))}
          </>
        )}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  statistics: {
    paddingVertical: 8,
    paddingRight: 6,
  },

  filters: {
    paddingBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 12,
  },

  reminder: {
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  reminderTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  reminderSubtitle: {
    marginTop: 4,
    color: "#666",
    fontSize: 14,
  },

  reminderDate: {
    marginTop: 8,
    fontSize: 13,
    color: "#2E7D32",
    fontWeight: "600",
  },

  bottomSpace: {
    height: 32,
  },
});