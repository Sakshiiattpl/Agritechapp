import FarmingTasksApi from "../api/farmingTasks.api";

const FarmingTasksService = {
  getDashboard: async () => {
    const [
      dashboard,
      statistics,
      categories,
      filters,
      tasks,
      reminders,
      actions,
    ] = await Promise.all([
      FarmingTasksApi.getDashboard(),
      FarmingTasksApi.getStatistics(),
      FarmingTasksApi.getCategories(),
      FarmingTasksApi.getFilters(),
      FarmingTasksApi.getTasks(),
      FarmingTasksApi.getReminders(),
      FarmingTasksApi.getTaskActions(),
    ]);

    return {
      dashboard: dashboard.data,
      statistics: statistics.data,
      categories: categories.data,
      filters: filters.data,
      tasks: tasks.data,
      reminders: reminders.data,
      actions: actions.data,
    };
  },

  refreshDashboard: async () => {
    return FarmingTasksService.getDashboard();
  },
};

export default FarmingTasksService;