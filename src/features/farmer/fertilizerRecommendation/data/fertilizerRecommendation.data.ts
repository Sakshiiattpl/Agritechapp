import type {
  FertilizerAction,
  FertilizerAdvice,
  FertilizerCrop,
  FertilizerDashboard,
  FertilizerRecommendation,
  FertilizerStatistic,
  SoilNutrient,
} from "../types";


export const fertilizerRecommendation: FertilizerRecommendation = {
  id: "1",
  fertilizerName: "NPK 20-20-20",
  type: "Balanced Fertilizer",
  crop: "Wheat",
  soilType: "Loamy Soil",
  quantity: "50 Kg / Acre",
  applicationTime: "Early Morning",
  frequency: "Every 30 Days",
  status: "Recommended",
};


export const fertilizerStatistics: FertilizerStatistic[] = [
  {
    id: "1",
    title: "Nitrogen",
    value: "72%",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "2",
    title: "Phosphorus",
    value: "58%",
    icon: "flask",
    color: "#FB8C00",
  },
  {
    id: "3",
    title: "Potassium",
    value: "80%",
    icon: "nutrition",
    color: "#8E24AA",
  },
  {
    id: "4",
    title: "Efficiency",
    value: "91%",
    icon: "speedometer",
    color: "#1E88E5",
  },
];


export const soilNutrients: SoilNutrient[] = [
  {
    id: "1",
    nutrient: "Nitrogen (N)",
    value: "72",
    unit: "%",
    level: "High",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "2",
    nutrient: "Phosphorus (P)",
    value: "58",
    unit: "%",
    level: "Medium",
    icon: "flask",
    color: "#FB8C00",
  },
  {
    id: "3",
    nutrient: "Potassium (K)",
    value: "80",
    unit: "%",
    level: "High",
    icon: "nutrition",
    color: "#8E24AA",
  },
];


export const fertilizerCrops: FertilizerCrop[] = [
  {
    id: "1",
    cropName: "Wheat",
    recommendedFertilizer: "NPK 20-20-20",
    season: "Winter",
    icon: "leaf",
  },
  {
    id: "2",
    cropName: "Rice",
    recommendedFertilizer: "Urea + DAP",
    season: "Monsoon",
    icon: "water",
  },
  {
    id: "3",
    cropName: "Cotton",
    recommendedFertilizer: "Potash Rich Fertilizer",
    season: "Summer",
    icon: "flower",
  },
];


export const fertilizerAdvice: FertilizerAdvice[] = [
  {
    id: "1",
    title: "Apply Nitrogen Fertilizer",
    description:
      "Nitrogen level is suitable for crop growth. Apply recommended quantity for better yield.",
    priority: "High",
    icon: "leaf",
  },
  {
    id: "2",
    title: "Avoid Over Fertilization",
    description:
      "Excess fertilizer can reduce soil quality. Follow the recommended dosage.",
    priority: "Medium",
    icon: "warning",
  },
  {
    id: "3",
    title: "Check Soil Before Application",
    description:
      "Regular soil testing helps maintain balanced nutrients.",
    priority: "Low",
    icon: "search",
  },
];


export const fertilizerActions: FertilizerAction[] = [
  {
    id: "1",
    title: "Apply Fertilizer",
    icon: "checkmark-circle",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Schedule Application",
    icon: "calendar",
    color: "#1E88E5",
  },
  {
    id: "3",
    title: "View Soil Report",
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


export const fertilizerDashboard: FertilizerDashboard = {
  recommendation: fertilizerRecommendation,
  statistics: fertilizerStatistics,
  nutrients: soilNutrients,
  crops: fertilizerCrops,
  advice: fertilizerAdvice,
  actions: fertilizerActions,
};