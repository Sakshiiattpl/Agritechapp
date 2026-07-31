import { Ionicons } from "@expo/vector-icons";

export interface SupportOption {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  route?: string;
  action?: "call" | "email" | "whatsapp";
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  whatsapp: string;
  website: string;
}