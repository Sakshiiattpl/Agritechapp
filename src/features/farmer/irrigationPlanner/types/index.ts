import { Ionicons } from "@expo/vector-icons";

export interface IrrigationPlan {
  id: string;
  fieldName: string;
  crop: string;
  irrigationType: string;
  nextIrrigationDate: string;
  nextIrrigationTime: string;
  waterRequired: string;
  status: "Scheduled" | "Running" | "Completed" | "Delayed";
}

export interface IrrigationStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface WaterLevel {
  id: string;
  title: string;
  value: string;
  unit: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface IrrigationRecommendation {
  id: string;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  icon: keyof typeof Ionicons.glyphMap;
}

export interface IrrigationHistory {
  id: string;
  date: string;
  duration: string;
  waterUsed: string;
  status: "Completed" | "Skipped";
}

export interface IrrigationAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface IrrigationDashboard {
  plan: IrrigationPlan;
  statistics: IrrigationStatistic[];
  waterLevels: WaterLevel[];
  recommendations: IrrigationRecommendation[];
  history: IrrigationHistory[];
  actions: IrrigationAction[];
}