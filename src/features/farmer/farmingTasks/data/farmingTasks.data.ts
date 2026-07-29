import type {
  FarmingTask,
  TaskAction,
  TaskCategory,
  TaskDashboard,
  TaskFilter,
  TaskReminder,
  TaskStatistic,
} from "../types";

export const TASK_DASHBOARD: TaskDashboard = {
  totalTasks: 18,
  completedTasks: 9,
  pendingTasks: 6,
  progress: 72,
};

export const TASK_STATISTICS: TaskStatistic[] = [
  {
    id: "1",
    title: "Total",
    value: "18",
    icon: "clipboard",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Completed",
    value: "09",
    icon: "checkmark-circle",
    color: "#43A047",
  },
  {
    id: "3",
    title: "Pending",
    value: "06",
    icon: "time",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "In Progress",
    value: "03",
    icon: "sync",
    color: "#1565C0",
  },
];

export const TASK_CATEGORIES: TaskCategory[] = [
  {
    id: "1",
    title: "Irrigation",
    icon: "water",
    color: "#1E88E5",
  },
  {
    id: "2",
    title: "Fertilizer",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "3",
    title: "Spraying",
    icon: "flask",
    color: "#F4511E",
  },
  {
    id: "4",
    title: "Harvest",
    icon: "nutrition",
    color: "#F9A825",
  },
];

export const TASK_FILTERS: TaskFilter[] = [
  {
    id: "1",
    title: "All",
    value: "All",
  },
  {
    id: "2",
    title: "Pending",
    value: "Pending",
  },
  {
    id: "3",
    title: "In Progress",
    value: "In Progress",
  },
  {
    id: "4",
    title: "Completed",
    value: "Completed",
  },
];

export const FARMING_TASKS: FarmingTask[] = [
  {
    id: "1",
    title: "Irrigate Wheat Field",
    description: "Provide light irrigation during early morning.",
    category: "Irrigation",
    crop: "Wheat",
    date: "Today",
    time: "07:00 AM",
    priority: "High",
    status: "Pending",
    icon: "water",
  },
  {
    id: "2",
    title: "Apply Urea Fertilizer",
    description: "Apply recommended nitrogen dosage.",
    category: "Fertilizer",
    crop: "Wheat",
    date: "Tomorrow",
    time: "09:30 AM",
    priority: "Medium",
    status: "In Progress",
    icon: "leaf",
  },
  {
    id: "3",
    title: "Spray Fungicide",
    description: "Prevent fungal infection in crop.",
    category: "Spraying",
    crop: "Mustard",
    date: "26 Jul",
    time: "08:00 AM",
    priority: "High",
    status: "Pending",
    icon: "flask",
  },
  {
    id: "4",
    title: "Harvest Mustard",
    description: "Harvest mature mustard crop.",
    category: "Harvest",
    crop: "Mustard",
    date: "30 Jul",
    time: "06:30 AM",
    priority: "Low",
    status: "Completed",
    icon: "nutrition",
  },
];

export const TASK_ACTIONS: TaskAction[] = [
  {
    id: "1",
    title: "Mark Complete",
    icon: "checkmark-circle",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Reschedule",
    icon: "calendar",
    color: "#1565C0",
  },
  {
    id: "3",
    title: "Edit Task",
    icon: "create",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Delete",
    icon: "trash",
    color: "#E53935",
  },
];

export const TASK_REMINDERS: TaskReminder[] = [
  {
    id: "1",
    title: "Water Wheat Crop",
    subtitle: "Morning irrigation recommended.",
    date: "Today • 07:00 AM",
  },
  {
    id: "2",
    title: "Apply Fertilizer",
    subtitle: "Nitrogen application due tomorrow.",
    date: "Tomorrow • 09:30 AM",
  },
  {
    id: "3",
    title: "Harvest Reminder",
    subtitle: "Prepare harvesting equipment.",
    date: "30 Jul • 06:30 AM",
  },
];