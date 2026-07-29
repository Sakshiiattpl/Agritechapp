import React from "react";

import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppHeader,
  AppRefreshContainer,
} from "@/components/ui";

import {
  AIChatBubble,
  AIInputBar,
} from "../components";

import useAIAssistant from "../hooks/useAIAssistant";

import type {
  AIMessage,
} from "../types";

export default function AIConversationScreen() {
  const {
    refreshing,
    refresh,

    messages,

    input,
    setInput,

    sendMessage,
  } = useAIAssistant();

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >
        <AppHeader
  title="Kisan AI"
  showBackButton
  onBack={() => router.back()}
/>
        <AppRefreshContainer
          refreshing={refreshing}
          onRefresh={refresh}
          contentContainerStyle={styles.content}
        >
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({
              item,
            }: {
              item: AIMessage;
            }) => (
              <AIChatBubble
                item={item}
              />
            )}
          />
        </AppRefreshContainer>

        <AIInputBar
          value={input}
          onChange={setInput}
          onSend={sendMessage}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 16,
    paddingBottom: 20,
  },
});