import { Ionicons } from "@expo/vector-icons";


export interface FertilizerRecommendation {
  id: string;
  fertilizerName: string;
  type: string;
  crop: string;
  soilType: string;
  quantity: string;
  applicationTime: string;
  frequency: string;
  status: "Recommended" | "Applied" | "Pending";
}


export interface FertilizerStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}


export interface SoilNutrient {
  id: string;
  nutrient: string;
  value: string;
  unit: string;
  level: "Low" | "Medium" | "High";
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}


export interface FertilizerCrop {
  id: string;
  cropName: string;
  recommendedFertilizer: string;
  season: string;
  icon: keyof typeof Ionicons.glyphMap;
}


export interface FertilizerAdvice {
  id: string;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  icon: keyof typeof Ionicons.glyphMap;
}


export interface FertilizerAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}


export interface FertilizerDashboard {
  recommendation: FertilizerRecommendation;
  statistics: FertilizerStatistic[];
  nutrients: SoilNutrient[];
  crops: FertilizerCrop[];
  advice: FertilizerAdvice[];
  actions: FertilizerAction[];
}