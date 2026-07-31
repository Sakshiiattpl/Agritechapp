import { Ionicons } from "@expo/vector-icons";

export interface FarmerProfile {
  id: string;
  name: string;
  mobile: string;
  email: string;
  village: string;
  district: string;
  state: string;
  profileImage: string;
  farmArea: string;
  farmingType: string;
  experience: string;
  language: string;
}

export interface ProfileStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface ProfileMenu {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  route: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface FarmInfo {
  crop: string;
  area: string;
  season: string;
  irrigation: string;
}