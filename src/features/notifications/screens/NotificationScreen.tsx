import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppGrid,
  AppHeader,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  NotificationCard,
  NotificationFilter,
  NotificationStatCard,
} from "../components";

import useNotifications from "../hooks/useNotifications";

import type {
  NotificationItem,
  NotificationStatistic,
} from "../types";

export default function NotificationScreen() {
  const {
    refreshing,
    refresh,

    statistics,

    filters,

    notifications,

    selectedFilter,
    setSelectedFilter,
  } = useNotifications();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Notifications"
        showBackButton
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppText style={styles.heading}>
          Overview
        </AppText>

        <AppGrid>
          {statistics.map(
            (item: NotificationStatistic) => (
              <NotificationStatCard
                key={item.id}
                item={item}
              />
            )
          )}
        </AppGrid>

        <AppText style={styles.heading}>
          Categories
        </AppText>

        <NotificationFilter
          filters={filters}
          selected={selectedFilter}
          onChange={setSelectedFilter}
        />

        <AppText style={styles.heading}>
          Recent Notifications
        </AppText>

        {notifications.map(
          (item: NotificationItem) => (
            <NotificationCard
              key={item.id}
              item={item}
              onPress={() =>
                router.push({
                  pathname:
                    "/notifications/detail",
                  params: {
                    id: item.id,
                  },
                })
              }
            />
          )
        )}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F7F8FA",
    },

    content: {
      padding: 20,
      paddingBottom: 40,
    },

    heading: {
      fontSize: 18,
      fontWeight: "700",
      marginTop: 22,
      marginBottom: 14,
    },
  });