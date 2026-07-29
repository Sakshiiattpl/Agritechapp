import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  CalendarHeroCard,
  ProgressCard,
  CropTimelineCard,
  StageBadge,
  TaskCard,
} from "../components";

import useCropCalendar from "../hooks/useCropCalendar";

import type {
  CropStage,
  FarmingTask,
} from "../types";

export default function CalendarDetailScreen() {
  const {
    refreshing,
    refresh,
calendar,
    crop,
    season,
    currentStage,
    progress,

    stages,
    tasks,
  } = useCropCalendar();
  if (!calendar) {
  return null;
}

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

        <AppText style={styles.crop}>
          {crop}
        </AppText>

        <AppText style={styles.season}>
          {season} Season
        </AppText>

        <StageBadge
          stage={currentStage}
        />

        <ProgressCard
          progress={progress}
        />

        <AppText style={styles.heading}>
          Growth Timeline
        </AppText>

        {stages.map(
          (item: CropStage) => (
            <CropTimelineCard
              key={item.id}
              item={item}
            />
          )
        )}

        <AppText style={styles.heading}>
          Stage Tasks
        </AppText>

        {tasks.map(
          (item: FarmingTask) => (
            <TaskCard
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

  crop: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 20,
  },

  season: {
    fontSize: 15,
    color: "#757575",
    marginTop: 4,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 28,
    marginBottom: 14,
  },
});