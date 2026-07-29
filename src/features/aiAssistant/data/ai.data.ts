import type {
  AIConversation,
  AIMessage,
  AIQuickAction,
  AISuggestion,
} from "../types";

export const QUICK_ACTIONS: AIQuickAction[] = [
  {
    id: "1",
    title: "Crop Advice",
    icon: "leaf",
    color: "#2E7D32",
  },
  {
    id: "2",
    title: "Disease",
    icon: "medkit",
    color: "#E53935",
  },
  {
    id: "3",
    title: "Weather",
    icon: "partly-sunny",
    color: "#FB8C00",
  },
  {
    id: "4",
    title: "Market Price",
    icon: "cash",
    color: "#1976D2",
  },
];

export const SUGGESTIONS: AISuggestion[] = [
  {
    id: "1",
    title: "Best fertilizer for wheat?",
  },
  {
    id: "2",
    title: "Today's weather advice",
  },
  {
    id: "3",
    title: "How to increase crop yield?",
  },
  {
    id: "4",
    title: "Disease identification",
  },
];

export const CHAT_MESSAGES: AIMessage[] = [
  {
    id: "1",
    sender: "user",
    message: "My wheat leaves are turning yellow.",
    time: "09:20 AM",
  },
  {
    id: "2",
    sender: "ai",
    message:
      "Yellow leaves may indicate nitrogen deficiency or water stress. Please upload a crop image for accurate diagnosis.",
    time: "09:21 AM",
  },
];

export const CONVERSATIONS: AIConversation[] = [
  {
    id: "1",
    title: "Wheat Disease",
    lastMessage: "Upload crop image",
    date: "Today",
  },
  {
    id: "2",
    title: "Weather Advisory",
    lastMessage: "Rain expected tomorrow",
    date: "Yesterday",
  },
];