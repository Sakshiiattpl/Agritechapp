import { Ionicons } from "@expo/vector-icons";

export interface FarmerProfile {
  id: string;
  name: string;
  village: string;
  state: string;
  avatar?: string;
}
export interface DashboardUser {
  id: string;
  name: string;
  village: string;
  state: string;
  avatar?: string;
}

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  rainChance: number;
}

export interface QuickAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
  color: string;
}

export interface MarketPrice {
  id: string;
  crop: string;
  market: string;
  price: number;
  unit: string;
  trend: "up" | "down" | "stable";
}

export interface FarmerStatistic {
  id: string;
  title: string;
  value: string;
  icon: string;
  color: string;
}
export interface FarmerDashboardResponse {
  profile: FarmerProfile;
  statistics: FarmerStatistic[];
  weather: WeatherData;
  quickActions: QuickAction[];
  marketPrices: MarketPrice[];
  farmHealthScore: FarmHealthScore;
  todaysTip: TodaysTip;
}

export interface FarmHealthScore {
  score: number;        // 0-100
  status: "Poor" | "Average" | "Good" | "Excellent";
}

export interface TodaysTip {
  id: string;
  message: string;
  icon?: string;
}