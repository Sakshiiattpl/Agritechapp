import { Ionicons } from "@expo/vector-icons";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category:
    | "Weather"
    | "Disease"
    | "Market"
    | "Government"
    | "Order"
    | "Reminder";
  date: string;
  time: string;
  read: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface NotificationFilter {
  id: string;
  title: string;
}

export interface NotificationStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}