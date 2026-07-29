import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppGrid,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";
import { useRouter } from "expo-router";

import {
  CalendarHeroCard,
  MonthSelector,
  CalendarStatCard,
  ProgressCard,
  CropTimelineCard,
  TaskCard,
  ReminderCard,
} from "../components";

import useCropCalendar from "../hooks/useCropCalendar";

import type {
  CalendarStatistic,
  CropStage,
  FarmingTask,
  Reminder,
  
} from "../types";

export default function CropCalendarScreen() {
 
  const router = useRouter();
    const {
    refreshing,
    refresh,

    selectedMonth,
    setSelectedMonth,

    months,
    statistics,
    progress,
 calendar,
    stages,
    tasks,
    reminders,
  } = useCropCalendar();
  if (!calendar) return null;

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <CalendarHeroCard
    calendar={calendar}
/>

        <MonthSelector
          months={months}
          selected={selectedMonth}
          onChange={setSelectedMonth}
        />

        <AppText style={styles.heading}>
          Overview
        </AppText>

        <AppGrid>
          {statistics.map(
            (item: CalendarStatistic) => (
              <CalendarStatCard
                key={item.id}
                item={item}
              />
            )
          )}
        </AppGrid>

        <ProgressCard
          progress={progress}
        />

        <AppText style={styles.heading}>
          Crop Timeline
        </AppText>

        {stages.map(
          (item: CropStage) => (
            <CropTimelineCard
    item={item}
    onPress={() =>
        router.push(
            "/(farmer)/crop-calender/detail"
        )
    }
/>
          )
        )}

        <AppText style={styles.heading}>
          Today's Tasks
        </AppText>

        {tasks.map(
          (item: FarmingTask) => (
            <TaskCard
  key={item.id}
  item={item}
  onPress={() =>
    router.push(
      "/(farmer)/crop-calender/task-detail"
    )
  }
/>
          )
        )}

        <AppText style={styles.heading}>
          Reminders
        </AppText>

        {reminders.map(
          (item: Reminder) => (
            <ReminderCard
              key={item.id}
              item={item}
            />
          )
        )}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 14,
  },
});