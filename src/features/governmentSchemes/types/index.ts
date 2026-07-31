import { Ionicons } from "@expo/vector-icons";

export interface GovernmentScheme {
  id: string;
  title: string;
  category: string;
  description: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  lastDate: string;
  status: "Open" | "Closed";
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface SchemeCategory {
  id: string;
  title: string;
}

export interface SchemeStatistic {
  id: string;
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}