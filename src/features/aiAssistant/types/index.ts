import { Ionicons } from "@expo/vector-icons";

export interface AIQuickAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export interface AIMessage {
  id: string;
  message: string;
  sender: "user" | "ai";
  time: string;
}

export interface AIConversation {
  id: string;
  title: string;
  lastMessage: string;
  date: string;
}

export interface AISuggestion {
  id: string;
  title: string;
}

export interface AIResponse {
  answer: string;
}

export interface AIChatRequest {
  message: string;
}