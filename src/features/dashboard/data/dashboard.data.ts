import {
  DashboardStatistic,
  DashboardUser,
  QuickAction,
} from "../types/index";
import { PersonalizedInsight } from "../types/index";


export const DASHBOARD_USER: DashboardUser = {
  id: "USER001",

  name: "Farmer",

  village: "Rajasthan",
};

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "1",

    title: "Crop Guide",

    subtitle: "AI Recommendation",

    icon: "leaf",

    route: "/farmer/crop-guide",

    color: "#2E7D32",
  },

  {
    id: "2",

    title: "Marketplace",

    subtitle: "Buy & Sell",

    icon: "storefront",

    route: "/marketplace",

    color: "#1565C0",
  },

  {
    id: "3",

    title: "Weather",

    subtitle: "Forecast",

    icon: "partly-sunny",

    route: "/weather",

    color: "#FF9800",
  },

  {
    id: "4",

    title: "AI Assistant",

    subtitle: "Ask Anything",

    icon: "sparkles",

    route: "/ai",

    color: "#7E57C2",
  },
 {
    id: "5",
    title: "Smart Guide",
    icon: "leaf",
    color: "#4CAF50",
    route: "/smart-guide",
  },

];

export const DASHBOARD_STATS: DashboardStatistic[] = [
  {
    id: "1",

    title: "My Crops",

    value: "06",

    icon: "leaf",

    color: "#43A047",
  },

  {
    id: "2",

    title: "Orders",

    value: "12",

    icon: "cart",

    color: "#1976D2",
  },

  {
    id: "3",

    title: "Schemes",

    value: "04",

    icon: "document-text",

    color: "#F57C00",
  },

  {
    id: "4",

    title: "Experts",

    value: "18",

    icon: "people",

    color: "#8E24AA",
  },
];



export const PERSONALIZED_INSIGHTS: PersonalizedInsight[] = [
  {
    id: "1",
    title: "Wheat",
    subtitle: "Good time to irrigate today",
    icon: "leaf",
    iconBg: "#E8F5E9",
    buttonLabel: "View Details",
    route: "/farmer/crop-guide/wheat",
  },
  {
    id: "2",
    title: "Market Price Alert",
    subtitle: "Soybean price increased ₹120/quintal",
    icon: "pricetag",
    iconBg: "#FFF3E0",
    buttonLabel: "View Prices",
    route: "/market-prices",
  },
  {
    id: "3",
    title: "Weather Alert",
    subtitle: "Heavy rainfall expected in your area",
    icon: "rainy",
    iconBg: "#E3F2FD",
    buttonLabel: "View Forecast",
    route: "/weather",
  },
];