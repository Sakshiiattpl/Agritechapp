import { Ionicons } from "@expo/vector-icons";

export interface Expert {
  id: string;
  name: string;
  specialization: string;
  qualification: string;
  experience: number;
  rating: number;
  consultations: number;
  image: string;
  location: string;
  languages: string[];
  available: boolean;
  consultationFee: number;
}

export interface Appointment {
  id: string;
  expertName: string;
  specialization: string;
  date: string;
  time: string;
  type: "Video" | "Voice" | "Chat";
  status: "Upcoming" | "Completed" | "Cancelled";
}

export interface ExpertStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface ExpertCategory {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface ExpertDashboard {
  totalExperts: number;
  availableExperts: number;
  appointments: number;
  completedConsultations: number;
}