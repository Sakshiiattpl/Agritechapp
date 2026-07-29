import {
  useCallback,
  useEffect,
  useState,
} from "react";

import CropCalendarApi from "../api/cropCalendar.api";

import type {
  CalendarMonth,
  CalendarStatistic,
  CropCalendar,
  CropStage,
  FarmingTask,
  Reminder,
} from "../types";

export default function useCropCalendar() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [calendar, setCalendar] =
    useState<CropCalendar | null>(null);

  const [months, setMonths] =
    useState<CalendarMonth[]>([]);

  const [selectedMonth, setSelectedMonth] =
    useState("Jan");

  const [statistics, setStatistics] =
    useState<CalendarStatistic[]>([]);

  const [stages, setStages] =
    useState<CropStage[]>([]);

  const [tasks, setTasks] =
    useState<FarmingTask[]>([]);

  const [reminders, setReminders] =
    useState<Reminder[]>([]);

  const loadData =
    useCallback(async () => {
      try {
        const response =
          await CropCalendarApi.getCalendar();

        setCalendar(
          response.calendar
        );

        setMonths(
          response.months
        );

        setStatistics(
          response.statistics
        );

        setStages(
          response.stages
        );

        setTasks(
          response.tasks
        );

        setReminders(
          response.reminders
        );
      } finally {
        setLoading(false);
      }
    }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const refresh =
    useCallback(async () => {
      setRefreshing(true);

      try {
        const response =
          await CropCalendarApi.refreshCalendar();

        setCalendar(
          response.calendar
        );

        setMonths(
          response.months
        );

        setStatistics(
          response.statistics
        );

        setStages(
          response.stages
        );

        setTasks(
          response.tasks
        );

        setReminders(
          response.reminders
        );
      } finally {
        setRefreshing(false);
      }
    }, []);

  return {
    loading,

    refreshing,

    refresh,

    calendar,

    months,

    selectedMonth,

    setSelectedMonth,

    statistics,

    stages,

    tasks,

    reminders,

    progress:
      calendar?.progress ?? 0,

    currentStage:
      calendar?.currentStage ??
      "",

    crop:
      calendar?.crop ?? "",

    season:
      calendar?.season ?? "",
  };
}