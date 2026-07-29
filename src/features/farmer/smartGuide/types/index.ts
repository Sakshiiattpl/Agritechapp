import { Ionicons } from "@expo/vector-icons";


export interface SmartGuide {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
  color: string;
}


export interface CropStage {
  id: string;
  title: string;
  subtitle: string;
  progress: number;
  image: string;
}


export interface CropAdvisory {
  id: string;
  crop: string;
  title: string;
  description: string;
  image: string;
  season: string;
}


export interface PestDisease {
  id: string;
  name: string;
  crop: string;
  severity: "Low" | "Medium" | "High";
  symptoms: string[];
  solution: string;
  image: string;
}


export interface CalendarTask {
  id: string;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}


export interface FarmingTask {
  id: string;
  title: string;
  description: string;
  status: "Pending" | "Completed";
}



// 🌱 Irrigation Planner

export interface IrrigationPlan {
  id: string;
  crop: string;
  field: string;
  waterLevel: string;
  nextIrrigation: string;
  status: string;
}



// 🌾 Fertilizer Recommendation

export interface FertilizerRecommendation {
  id: string;
  crop: string;
  fertilizerName: string;
  quantity: string;
  applicationTime: string;
  status: string;
}



// 🌍 Soil Health

export interface SoilHealth {
  id: string;
  soilType: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  ph: string;
  status: string;
}



// 🌦 Weather

export interface WeatherInfo {
  id: string;
  location: string;
  temperature: string;
  humidity: string;
  rainfall: string;
  condition: string;
}



// 🤖 AI Assistant

export interface AIQuickAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  prompt: string;
}
