import { Ionicons } from "@expo/vector-icons";

export interface DiseaseCategory {
  id: string;
  title: string;
}

export interface Disease {
  id: string;

  crop: string;

  name: string;

  severity: "Low" | "Medium" | "High";

  symptoms: string[];

  treatment: string[];

  prevention: string[];

  image: string;
}

export interface ScanResult {
  disease: string;

  confidence: number;

  treatment: string[];
}

export interface DiseaseCardData {
  id: string;

  crop: string;

  name: string;

  severity: "Low" | "Medium" | "High";

  image: string;

  icon: keyof typeof Ionicons.glyphMap;
}