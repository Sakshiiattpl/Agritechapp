import { Ionicons } from "@expo/vector-icons";

export interface CurrentWeather {
  temperature: number;
  condition: string;
  location: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  uvIndex: number;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface WeatherForecast {
  id: string;
  day: string;
  date: string;
  minTemp: number;
  maxTemp: number;
  condition: string;
  chanceOfRain: number;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface HourlyForecast {
  id: string;
  time: string;
  temperature: number;
  condition: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface WeatherStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface WeatherMetric {
  id: string;
  title: string;
  value: string;
  unit: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface WeatherAdvisory {
  id: string;
  title: string;
  description: string;
  severity: "Low" | "Medium" | "High";
  icon: keyof typeof Ionicons.glyphMap;
}

export interface WeatherAlert {
  id: string;
  title: string;
  description: string;
  type: "Rain" | "Storm" | "Heat" | "Wind";
  color: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface WeatherAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface WeatherDashboard {
  current: CurrentWeather;
  statistics: WeatherStatistic[];
  metrics: WeatherMetric[];
  hourlyForecast: HourlyForecast[];
  forecast: WeatherForecast[];
  advisories: WeatherAdvisory[];
  alerts: WeatherAlert[];
  actions: WeatherAction[];
}

export type DailyForecast = WeatherForecast;
export type FarmingAdvice = WeatherAdvisory;