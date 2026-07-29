import { Ionicons } from "@expo/vector-icons";

export interface SoilHealth {
  id: string;
  fieldName: string;
  healthScore: number;
  status: "Poor" | "Fair" | "Good" | "Excellent";
  lastUpdated: string;
}

export interface SoilParameter {
  id: string;
  title: string;
  value: string;
  unit: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface SoilNutrient {
  id: string;
  name: string;
  level: "Low" | "Medium" | "High";
  value: string;
  color: string;
}

export interface SoilRecommendation {
  id: string;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  icon: keyof typeof Ionicons.glyphMap;
}

export interface SoilHistory {
  id: string;
  date: string;
  score: number;
  status: "Poor" | "Fair" | "Good" | "Excellent";
}

export interface SoilAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface SoilStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface SoilDashboard {
  health: SoilHealth;
  statistics: SoilStatistic[];
  parameters: SoilParameter[];
  nutrients: SoilNutrient[];
  recommendations: SoilRecommendation[];
  history: SoilHistory[];
  actions: SoilAction[];
}

export interface FertilizerRecommendation {
  id: string;
  crop: string;
  fertilizerName: string;
  quantity: string;
  applicationTime: string;
  status: string;
}