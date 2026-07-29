export interface DashboardStatistic {
  id: string;
  title: string;
  value: string | number;
  icon: string;
  color: string;
}

export interface DashboardUser {
  id: string;
  name: string;
  village: string;
   unreadNotifications?: number;  
   avatar?: string; // add
}

export interface WeatherInfo {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  airQuality: string;
  icon?: string;


}

export interface MarketPrice {
  id: string;
  crop: string;
  market: string;
  price: number;
  trend: "up" | "down" | "stable";
  unit: string;
}

export interface QuickAction {
  id: string;

  title: string;

  subtitle?: string;

  icon: string;

  route: string;

  color: string;
}

export interface QuickAccessItem {
  id: string;
  label: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  route: string;
}
export interface PersonalizedInsight {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  iconBg: string;
  buttonLabel: string;
  route: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  route: string;
}