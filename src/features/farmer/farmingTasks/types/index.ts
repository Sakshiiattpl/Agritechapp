import { Ionicons } from "@expo/vector-icons";

export interface FarmingTask {
  id: string;
  title: string;
  description: string;
  category: string;
  crop: string;
  date: string;
  time: string;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "In Progress" | "Completed";
  icon: keyof typeof Ionicons.glyphMap;
}

export interface TaskStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface TaskCategory {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface TaskFilter {
  id: string;
  title: string;
  value: "All" | "Pending" | "In Progress" | "Completed";
}

export interface TaskAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface TaskReminder {
  id: string;
  title: string;
  subtitle: string;
  date: string;
}

export interface TaskDashboard {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  progress: number;
}