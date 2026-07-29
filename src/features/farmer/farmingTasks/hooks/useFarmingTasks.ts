import { useEffect, useMemo, useState } from "react";

import FarmingTasksService from "../services/farmingTasks.service";

import type {
  FarmingTask,
  TaskAction,
  TaskCategory,
  TaskDashboard,
  TaskFilter,
  TaskReminder,
  TaskStatistic,
} from "../types";

export default function useFarmingTasks() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [dashboard, setDashboard] =
    useState<TaskDashboard | null>(null);

  const [statistics, setStatistics] =
    useState<TaskStatistic[]>([]);

  const [categories, setCategories] =
    useState<TaskCategory[]>([]);

  const [filters, setFilters] =
    useState<TaskFilter[]>([]);

  const [tasks, setTasks] =
    useState<FarmingTask[]>([]);

  const [reminders, setReminders] =
    useState<TaskReminder[]>([]);

  const [actions, setActions] =
    useState<TaskAction[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState<string>("All");

  const [selectedFilter, setSelectedFilter] =
    useState<string>("All");

  const [selectedTask, setSelectedTask] =
    useState<FarmingTask | null>(null);

  const loadDashboard = async () => {
    setLoading(true);

    try {
      const data =
        await FarmingTasksService.getDashboard();

      setDashboard(data.dashboard);
      setStatistics(data.statistics);
      setCategories(data.categories);
      setFilters(data.filters);
      setTasks(data.tasks);
      setReminders(data.reminders);
      setActions(data.actions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const refresh = async () => {
    setRefreshing(true);

    await loadDashboard();

    setRefreshing(false);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const categoryMatch =
        selectedCategory === "All" ||
        task.category === selectedCategory;

      const statusMatch =
        selectedFilter === "All" ||
        task.status === selectedFilter;

      return categoryMatch && statusMatch;
    });
  }, [
    tasks,
    selectedCategory,
    selectedFilter,
  ]);

  return {
    loading,
    refreshing,
    refresh,

    dashboard,

    statistics,

    categories,

    filters,

    tasks: filteredTasks,

    reminders,

    actions,

    selectedCategory,
    setSelectedCategory,

    selectedFilter,
    setSelectedFilter,

    selectedTask,
    setSelectedTask,
  };
}