import {
  useMemo,
  useState,
} from "react";

import {
  NOTIFICATIONS,
  NOTIFICATION_FILTERS,
  NOTIFICATION_STATS,
} from "../data/notification.data";

export default function useNotifications() {
  const [refreshing, setRefreshing] =
    useState(false);

  const [selectedFilter, setSelectedFilter] =
    useState("All");

  const refresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 600);
  };

  const notifications =
    useMemo(() => {
      if (selectedFilter === "All") {
        return NOTIFICATIONS;
      }

      return NOTIFICATIONS.filter(
        (item) =>
          item.category ===
          selectedFilter
      );
    }, [selectedFilter]);

  return {
    refreshing,
    refresh,

    statistics:
      NOTIFICATION_STATS,

    filters:
      NOTIFICATION_FILTERS,

    notifications,

    selectedFilter,

    setSelectedFilter,
  };
}