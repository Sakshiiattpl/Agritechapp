import {
  FARMING_TASKS,
  TASK_ACTIONS,
  TASK_CATEGORIES,
  TASK_DASHBOARD,
  TASK_FILTERS,
  TASK_REMINDERS,
  TASK_STATISTICS,
} from "../data/farmingTasks.data";

const FarmingTasksApi = {
  getDashboard: async () => {
    return Promise.resolve({
      data: TASK_DASHBOARD,
    });
  },

  refreshDashboard: async () => {
    return Promise.resolve({
      data: TASK_DASHBOARD,
    });
  },

  getTasks: async () => {
    return Promise.resolve({
      data: FARMING_TASKS,
    });
  },

  getStatistics: async () => {
    return Promise.resolve({
      data: TASK_STATISTICS,
    });
  },

  getCategories: async () => {
    return Promise.resolve({
      data: TASK_CATEGORIES,
    });
  },

  getFilters: async () => {
    return Promise.resolve({
      data: TASK_FILTERS,
    });
  },

  getReminders: async () => {
    return Promise.resolve({
      data: TASK_REMINDERS,
    });
  },

  getTaskActions: async () => {
    return Promise.resolve({
      data: TASK_ACTIONS,
    });
  },
};

export default FarmingTasksApi;