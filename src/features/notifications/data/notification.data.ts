import type {
  NotificationFilter,
  NotificationItem,
  NotificationStatistic,
} from "../types";

export const NOTIFICATION_STATS: NotificationStatistic[] = [
  {
    id: "1",
    title: "Total",
    value: "24",
    icon: "notifications",
    color: "#1976D2",
  },
  {
    id: "2",
    title: "Unread",
    value: "08",
    icon: "mail-unread",
    color: "#E53935",
  },
  {
    id: "3",
    title: "Reminder",
    value: "06",
    icon: "alarm",
    color: "#FB8C00",
  },
];

export const NOTIFICATION_FILTERS: NotificationFilter[] = [
  {
    id: "1",
    title: "All",
  },
  {
    id: "2",
    title: "Weather",
  },
  {
    id: "3",
    title: "Disease",
  },
  {
    id: "4",
    title: "Market",
  },
  {
    id: "5",
    title: "Government",
  },
  {
    id: "6",
    title: "Order",
  },
];

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "1",
    title: "Rain Alert",
    message: "Heavy rainfall expected tomorrow.",
    category: "Weather",
    date: "29 Jul 2026",
    time: "09:00 AM",
    read: false,
    icon: "rainy",
    color: "#1976D2",
  },
  {
    id: "2",
    title: "Disease Warning",
    message: "Leaf blight detected nearby.",
    category: "Disease",
    date: "29 Jul 2026",
    time: "08:30 AM",
    read: false,
    icon: "medkit",
    color: "#E53935",
  },
  {
    id: "3",
    title: "Market Price Updated",
    message: "Wheat price increased by ₹120/quintal.",
    category: "Market",
    date: "28 Jul 2026",
    time: "05:15 PM",
    read: true,
    icon: "cash",
    color: "#2E7D32",
  },
  {
    id: "4",
    title: "PM-Kisan Scheme",
    message: "New installment released.",
    category: "Government",
    date: "27 Jul 2026",
    time: "10:00 AM",
    read: true,
    icon: "business",
    color: "#8E24AA",
  },
  {
    id: "5",
    title: "Order Delivered",
    message: "Your fertilizer order has arrived.",
    category: "Order",
    date: "26 Jul 2026",
    time: "03:45 PM",
    read: false,
    icon: "cube",
    color: "#FB8C00",
  },
  {
    id: "6",
    title: "Irrigation Reminder",
    message: "Water your wheat field today.",
    category: "Reminder",
    date: "26 Jul 2026",
    time: "06:30 AM",
    read: true,
    icon: "water",
    color: "#00ACC1",
  },
];