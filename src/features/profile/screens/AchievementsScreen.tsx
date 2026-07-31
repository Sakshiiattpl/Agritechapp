import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  AppEmpty,
  AppHeader,
  AppRefreshContainer,
} from "@/components/ui";

import {
  AchievementCard,
} from "../components";

import useProfile from "../hooks/useProfile";

export default function AchievementsScreen() {
  const {
    achievements,
    refreshing,
    refresh,
  } = useProfile();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Achievements"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        {achievements.length > 0 ? (
          achievements.map((item) => (
            <AchievementCard
              key={item.id}
              item={item}
            />
          ))
        ) : (
          <AppEmpty
            title="No Achievements"
            description="Your achievements will appear here."
          />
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
});