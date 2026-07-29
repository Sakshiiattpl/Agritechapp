import { useEffect, useState } from "react";

import AIAssistantService from "../services/ai.service";

import {
  CHAT_MESSAGES,
  CONVERSATIONS,
  QUICK_ACTIONS,
  SUGGESTIONS,
} from "../data/ai.data";

import type {
  AIConversation,
  AIMessage,
} from "../types";

export default function useAIAssistant() {
  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [messages, setMessages] =
    useState<AIMessage[]>(CHAT_MESSAGES);

  const [conversations, setConversations] =
    useState<AIConversation[]>(CONVERSATIONS);

  const [input, setInput] =
    useState("");

  const load = async () => {
    setLoading(true);

    try {
      await AIAssistantService.getHistory();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const refresh = async () => {
    setRefreshing(true);

    await load();

    setRefreshing(false);
  };

  const sendMessage = async () => {
  if (!input.trim()) {
    return;
  }

  const text = input.trim();

  const userMessage: AIMessage = {
    id: Date.now().toString(),
    sender: "user",
    message: text,
    time: "Now",
  };

  setMessages((prev) => [
    ...prev,
    userMessage,
  ]);

  setInput("");

  try {
    const response =
      await AIAssistantService.chat(text);

    setMessages((prev) => [
      ...prev,
      {
        id: `${Date.now()}-ai`,
        sender: "ai",
        message:
          response.answer ??
          "Sorry, I couldn't understand your question.",
        time: "Now",
      },
    ]);
  } catch {
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-mock`,
          sender: "ai",
          message:
            "This is a demo AI response. Connect your backend to receive real answers.",
          time: "Now",
        },
      ]);
    }, 600);
  }
};
  return {
    loading,
    refreshing,
    refresh,

    messages,
    conversations,

    quickActions: QUICK_ACTIONS,
    suggestions: SUGGESTIONS,

    input,
    setInput,

    sendMessage,
  };
}