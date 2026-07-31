import { Ionicons } from "@expo/vector-icons";

export interface Equipment {
  id: string;
  name: string;
  category: string;
  image: string;
  owner: string;
  location: string;
  pricePerDay: number;
  rating: number;
  available: boolean;
  description: string;
}

export interface EquipmentCategory {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface EquipmentStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface Booking {
  id: string;
  equipment: string;
  owner: string;
  startDate: string;
  endDate: string;
  totalAmount: number;
  status: "Pending" | "Confirmed" | "Completed";
}

export interface RentalDashboard {
  totalEquipment: number;
  myBookings: number;
  available: number;
  nearby: number;
}