import {
  FarmerProfile,
  FarmerStatistic,
  MarketPrice,
  QuickAction,
  WeatherData,
  FarmHealthScore,
  TodaysTip,
} from "../types";

export const FARMER_PROFILE: FarmerProfile = {
  id: "1",
  name: "Ramesh",
  village: "Jaipur",
  state: "Rajasthan",
};

export const FARM_HEALTH_SCORE: FarmHealthScore = {
  score: 75,
  status: "Good",
};

export const TODAYS_TIP: TodaysTip = {
  id: "1",
  message: "Irrigate wheat field today morning for better yield",
  icon: "water",
};

export const WEATHER: WeatherData = {
  location: "Jaipur",
  temperature: 31,
  condition: "Sunny",
  humidity: 62,
  windSpeed: 12,
  rainChance: 18,
};

export const STATISTICS: FarmerStatistic[] = [
  { id: "1", title: "My Crops", value: "06", icon: "leaf", color: "#2E7D32" },
  { id: "2", title: "Orders", value: "14", icon: "cart", color: "#1565C0" },
  { id: "3", title: "Experts", value: "08", icon: "people", color: "#7B1FA2" },
  { id: "4", title: "Schemes", value: "05", icon: "document-text", color: "#EF6C00" },
];

// Screen 01 Farmer Hub ke exact 4 Quick Access icons
export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "1",
    title: "Crop Guide",
    icon: "leaf",
    route: "/(farmer)/smart-guide",
    color: "#43A047",
  },
  {
    id: "2",
    title: "Soil Test",
    icon: "flask",
    route: "/farmer/soil-water/soil-test-booking",
    color: "#1565C0",
  },
  {
    id: "3",
    title: "Weather",
    icon: "partly-sunny",
    route: "/farmer/weather",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Schemes",
    icon: "document-text",
    route: "/farmer/finance-scheme/schemes",
    color: "#8E24AA",
  },
];

export const MARKET_PRICES: MarketPrice[] = [
  { id: "1", crop: "Wheat", market: "Jaipur", price: 2450, trend: "up", unit: "/Qtl" },
  { id: "2", crop: "Mustard", market: "Ajmer", price: 6120, trend: "stable", unit: "/Qtl" },
];