import type {
  CurrentWeather,
  HourlyForecast,
  WeatherAction,
  WeatherAdvisory,
  WeatherAlert,
  WeatherDashboard,
  WeatherForecast,
  WeatherMetric,
  WeatherStatistic,
} from "../types";

export const currentWeather: CurrentWeather = {
  temperature: 29,
  condition: "Partly Cloudy",
  location: "Jaipur, Rajasthan",
  humidity: 72,
  windSpeed: 14,
  rainfall: 30,
  uvIndex: 6,
  icon: "partly-sunny",
};

export const weatherStatistics: WeatherStatistic[] = [
  {
    id: "1",
    title: "Temperature",
    value: "29°C",
    icon: "thermometer",
    color: "#F57C00",
  },
  {
    id: "2",
    title: "Humidity",
    value: "72%",
    icon: "water",
    color: "#1E88E5",
  },
  {
    id: "3",
    title: "Wind",
    value: "14 km/h",
    icon: "speedometer",
    color: "#43A047",
  },
  {
    id: "4",
    title: "Rain Chance",
    value: "30%",
    icon: "rainy",
    color: "#5E35B1",
  },
];

export const weatherMetrics: WeatherMetric[] = [
  {
    id: "1",
    title: "UV Index",
    value: "6",
    unit: "/10",
    icon: "sunny",
    color: "#FB8C00",
  },
  {
    id: "2",
    title: "Visibility",
    value: "10",
    unit: "km",
    icon: "eye",
    color: "#3949AB",
  },
  {
    id: "3",
    title: "Pressure",
    value: "1012",
    unit: "hPa",
    icon: "analytics",
    color: "#00897B",
  },
  {
    id: "4",
    title: "Feels Like",
    value: "31",
    unit: "°C",
    icon: "thermometer",
    color: "#E53935",
  },
];

export const hourlyForecast: HourlyForecast[] = [
  {
    id: "1",
    time: "09 AM",
    temperature: 27,
    condition: "Sunny",
    icon: "sunny",
  },
  {
    id: "2",
    time: "12 PM",
    temperature: 31,
    condition: "Partly Cloudy",
    icon: "partly-sunny",
  },
  {
    id: "3",
    time: "03 PM",
    temperature: 33,
    condition: "Cloudy",
    icon: "cloud",
  },
  {
    id: "4",
    time: "06 PM",
    temperature: 29,
    condition: "Rain",
    icon: "rainy",
  },
  {
    id: "5",
    time: "09 PM",
    temperature: 25,
    condition: "Clear",
    icon: "moon",
  },
];

export const weatherForecast: WeatherForecast[] = [
  {
    id: "1",
    day: "Mon",
    date: "28 Jul",
    minTemp: 24,
    maxTemp: 32,
    condition: "Sunny",
    chanceOfRain: 10,
    icon: "sunny",
  },
  {
    id: "2",
    day: "Tue",
    date: "29 Jul",
    minTemp: 23,
    maxTemp: 31,
    condition: "Cloudy",
    chanceOfRain: 20,
    icon: "cloud",
  },
  {
    id: "3",
    day: "Wed",
    date: "30 Jul",
    minTemp: 22,
    maxTemp: 29,
    condition: "Rain",
    chanceOfRain: 80,
    icon: "rainy",
  },
  {
    id: "4",
    day: "Thu",
    date: "31 Jul",
    minTemp: 23,
    maxTemp: 30,
    condition: "Storm",
    chanceOfRain: 90,
    icon: "thunderstorm",
  },
  {
    id: "5",
    day: "Fri",
    date: "01 Aug",
    minTemp: 24,
    maxTemp: 31,
    condition: "Partly Cloudy",
    chanceOfRain: 40,
    icon: "partly-sunny",
  },
];

export const weatherAdvisories: WeatherAdvisory[] = [
  {
    id: "1",
    title: "Irrigation Recommended",
    description:
      "Low rainfall expected today. Irrigate crops during the early morning or evening.",
    severity: "Medium",
    icon: "water",
  },
  {
    id: "2",
    title: "Protect Young Plants",
    description:
      "Strong winds are expected tomorrow. Support young plants to avoid damage.",
    severity: "High",
    icon: "leaf",
  },
  {
    id: "3",
    title: "Ideal Spraying Time",
    description:
      "Wind speed is low during the morning, making it suitable for spraying pesticides.",
    severity: "Low",
    icon: "flask",
  },
];

export const weatherAlerts: WeatherAlert[] = [
  {
    id: "1",
    title: "Heavy Rain Alert",
    description:
      "Heavy rainfall is expected within the next 24 hours.",
    type: "Rain",
    color: "#1E88E5",
    icon: "rainy",
  },
  {
    id: "2",
    title: "High Temperature",
    description:
      "Afternoon temperatures may exceed 35°C. Avoid field work during peak hours.",
    type: "Heat",
    color: "#F57C00",
    icon: "sunny",
  },
];

export const weatherActions: WeatherAction[] = [
  {
    id: "1",
    title: "View 7-Day Forecast",
    icon: "calendar",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Weather Alerts",
    icon: "notifications",
    color: "#E53935",
  },
  {
    id: "3",
    title: "Farming Advisory",
    icon: "leaf",
    color: "#43A047",
  },
  {
    id: "4",
    title: "Refresh Weather",
    icon: "refresh",
    color: "#1565C0",
  },
];

export const weatherDashboard: WeatherDashboard = {
  current: currentWeather,
  statistics: weatherStatistics,
  metrics: weatherMetrics,
  hourlyForecast,
  forecast: weatherForecast,
  advisories: weatherAdvisories,
  alerts: weatherAlerts,
  actions: weatherActions,
};