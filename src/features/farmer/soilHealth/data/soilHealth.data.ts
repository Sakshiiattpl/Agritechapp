import type {
  SoilAction,
  SoilDashboard,
  SoilHealth,
  SoilHistory,
  SoilNutrient,
  SoilParameter,
  SoilRecommendation,
  SoilStatistic,
} from "../types";

export const soilHealth: SoilHealth = {
  id: "1",
  fieldName: "North Field",
  healthScore: 84,
  status: "Good",
  lastUpdated: "28 Jul 2026",
};

export const soilStatistics: SoilStatistic[] = [
  {
    id: "1",
    title: "Health Score",
    value: "84%",
    icon: "leaf",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Soil Moisture",
    value: "42%",
    icon: "water",
    color: "#1E88E5",
  },
  {
    id: "3",
    title: "Soil pH",
    value: "6.8",
    icon: "flask",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Organic Carbon",
    value: "0.82%",
    icon: "earth",
    color: "#8D6E63",
  },
];

export const soilParameters: SoilParameter[] = [
  {
    id: "1",
    title: "Soil pH",
    value: "6.8",
    unit: "",
    icon: "flask",
    color: "#FB8C00",
  },
  {
    id: "2",
    title: "Moisture",
    value: "42",
    unit: "%",
    icon: "water",
    color: "#1E88E5",
  },
  {
    id: "3",
    title: "Organic Carbon",
    value: "0.82",
    unit: "%",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "4",
    title: "Electrical Conductivity",
    value: "0.46",
    unit: "dS/m",
    icon: "flash",
    color: "#8E24AA",
  },
];

export const soilNutrients: SoilNutrient[] = [
  {
    id: "1",
    name: "Nitrogen (N)",
    level: "Low",
    value: "210 kg/ha",
    color: "#E53935",
  },
  {
    id: "2",
    name: "Phosphorus (P)",
    level: "Medium",
    value: "24 kg/ha",
    color: "#FB8C00",
  },
  {
    id: "3",
    name: "Potassium (K)",
    level: "High",
    value: "340 kg/ha",
    color: "#43A047",
  },
  {
    id: "4",
    name: "Zinc",
    level: "Medium",
    value: "1.1 ppm",
    color: "#1E88E5",
  },
  {
    id: "5",
    name: "Sulfur",
    level: "Low",
    value: "9 ppm",
    color: "#8E24AA",
  },
];

export const soilRecommendations: SoilRecommendation[] = [
  {
    id: "1",
    title: "Apply Nitrogen Fertilizer",
    description:
      "Nitrogen level is below the recommended range. Apply urea in split doses.",
    priority: "High",
    icon: "leaf",
  },
  {
    id: "2",
    title: "Maintain Soil Moisture",
    description:
      "Provide light irrigation to maintain optimum moisture for crop growth.",
    priority: "Medium",
    icon: "water",
  },
  {
    id: "3",
    title: "Add Organic Compost",
    description:
      "Incorporate compost or farmyard manure to improve soil organic matter.",
    priority: "Low",
    icon: "nutrition",
  },
];

export const soilHistory: SoilHistory[] = [
  {
    id: "1",
    date: "Jan 2026",
    score: 74,
    status: "Fair",
  },
  {
    id: "2",
    date: "Mar 2026",
    score: 78,
    status: "Good",
  },
  {
    id: "3",
    date: "May 2026",
    score: 81,
    status: "Good",
  },
  {
    id: "4",
    date: "Jul 2026",
    score: 84,
    status: "Good",
  },
];

export const soilActions: SoilAction[] = [
  {
    id: "1",
    title: "View Soil Report",
    icon: "document-text",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Book Soil Test",
    icon: "flask",
    color: "#1E88E5",
  },
  {
    id: "3",
    title: "Nutrient Advice",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "4",
    title: "Refresh Data",
    icon: "refresh",
    color: "#FB8C00",
  },
];

export const soilDashboard: SoilDashboard = {
  health: soilHealth,
  statistics: soilStatistics,
  parameters: soilParameters,
  nutrients: soilNutrients,
  recommendations: soilRecommendations,
  history: soilHistory,
  actions: soilActions,
};