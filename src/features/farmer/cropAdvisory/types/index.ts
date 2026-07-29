import { Ionicons } from "@expo/vector-icons";

export interface CropCategory {
  id: string;
  title: string;
}

export interface CropAdvisory {
  id: string;
  crop: string;
  title: string;
  description: string;
  season: string;
  sowing: string;
  soil: string;
  image: string;
}

export interface AIRecommendation {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}