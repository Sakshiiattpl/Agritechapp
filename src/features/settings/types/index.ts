import { Ionicons } from "@expo/vector-icons";

export interface SettingsUser {
  id: string;
  name: string;
  mobile: string;
  email: string;
  profileImage: string;
}

export interface SettingsItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  route?: string;
  type: "navigation" | "switch";
  value?: boolean;
}

export interface SettingsGroup {
  id: string;
  title: string;
  items: SettingsItem[];
}

export interface LanguageOption {
  id: string;
  name: string;
  code: string;
  selected: boolean;
}

export interface AboutApp {
  appName: string;
  version: string;
  company: string;
  website: string;
  email: string;
}