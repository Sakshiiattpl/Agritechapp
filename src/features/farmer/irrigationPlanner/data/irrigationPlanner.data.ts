import type {
  IrrigationAction,
  IrrigationDashboard,
  IrrigationHistory,
  IrrigationPlan,
  IrrigationRecommendation,
  IrrigationStatistic,
  WaterLevel,
} from "../types";

export const irrigationPlan: IrrigationPlan = {
  id: "1",
  fieldName: "North Field",
  crop: "Wheat",
  irrigationType: "Drip Irrigation",
  nextIrrigationDate: "30 Jul 2026",
  nextIrrigationTime: "06:00 AM",
  waterRequired: "1200 Liters",
  status: "Scheduled",
};

export const irrigationStatistics: IrrigationStatistic[] = [
  {
    id: "1",
    title: "Water Used",
    value: "4500 L",
    icon: "water",
    color: "#1E88E5",
  },
  {
    id: "2",
    title: "Efficiency",
    value: "92%",
    icon: "speedometer",
    color: "#43A047",
  },
  {
    id: "3",
    title: "Irrigations",
    value: "18",
    icon: "repeat",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Saved Water",
    value: "28%",
    icon: "leaf",
    color: "#2E7D32",
  },
];

export const waterLevels: WaterLevel[] = [
  {
    id: "1",
    title: "Soil Moisture",
    value: "42",
    unit: "%",
    icon: "water",
    color: "#1E88E5",
  },
  {
    id: "2",
    title: "Tank Level",
    value: "78",
    unit: "%",
    icon: "speedometer",
    color: "#43A047",
  },
  {
    id: "3",
    title: "Water Flow",
    value: "15",
    unit: "L/min",
    icon: "funnel",
    color: "#8E24AA",
  },
  {
    id: "4",
    title: "Temperature",
    value: "32",
    unit: "°C",
    icon: "thermometer",
    color: "#FB8C00",
  },
];

export const irrigationRecommendations: IrrigationRecommendation[] = [
  {
    id: "1",
    title: "Irrigate Tomorrow Morning",
    description:
      "Soil moisture is decreasing. Schedule irrigation during early morning for better water absorption.",
    priority: "High",
    icon: "water",
  },
  {
    id: "2",
    title: "Reduce Water Usage",
    description:
      "Current irrigation efficiency is good. Maintain drip irrigation settings.",
    priority: "Medium",
    icon: "leaf",
  },
  {
    id: "3",
    title: "Check Irrigation Pipes",
    description:
      "Regular inspection helps prevent water loss and improves field coverage.",
    priority: "Low",
    icon: "construct",
  },
];

export const irrigationHistory: IrrigationHistory[] = [
  {
    id: "1",
    date: "25 Jul 2026",
    duration: "45 Minutes",
    waterUsed: "1100 Liters",
    status: "Completed",
  },
  {
    id: "2",
    date: "20 Jul 2026",
    duration: "50 Minutes",
    waterUsed: "1300 Liters",
    status: "Completed",
  },
  {
    id: "3",
    date: "15 Jul 2026",
    duration: "40 Minutes",
    waterUsed: "950 Liters",
    status: "Skipped",
  },
];

export const irrigationActions: IrrigationAction[] = [
  {
    id: "1",
    title: "Start Irrigation",
    icon: "play-circle",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Schedule Irrigation",
    icon: "calendar",
    color: "#1E88E5",
  },
  {
    id: "3",
    title: "Water Report",
    icon: "document-text",
    color: "#8E24AA",
  },
  {
    id: "4",
    title: "Refresh Data",
    icon: "refresh",
    color: "#FB8C00",
  },
];

export const irrigationDashboard: IrrigationDashboard = {
  plan: irrigationPlan,
  statistics: irrigationStatistics,
  waterLevels,
  recommendations: irrigationRecommendations,
  history: irrigationHistory,
  actions: irrigationActions,
};