import React from "react";

import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  AIHeader,
  AIQuickAction,
  AISuggestionChip,
  AIConversationCard,
} from "../components";

import useAIAssistant from "../hooks/useAIAssistant";

import type {
  AIConversation,
  AIQuickAction as QuickAction,
  AISuggestion,
} from "../types";

export default function AIAssistantScreen() {
  const {
    refreshing,
    refresh,

    quickActions,
    suggestions,
    conversations,
  } = useAIAssistant();

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AIHeader />

        <AppText style={styles.heading}>
          Quick Actions
        </AppText>

        <FlatList
          horizontal
          data={quickActions}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({
            item,
          }: {
            item: QuickAction;
          }) => (
            <AIQuickAction
              item={item}
              onPress={() =>
                router.push(
                  "/(farmer)/ai/conversation"
                )
              }
            />
          )}
        />

        <AppText style={styles.heading}>
          Suggestions
        </AppText>

        <FlatList
          horizontal
          data={suggestions}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({
            item,
          }: {
            item: AISuggestion;
          }) => (
            <AISuggestionChip
              item={item}
              onPress={() =>
                router.push(
                  "/(farmer)/ai/conversation"
                )
              }
            />
          )}
        />

        <View style={styles.row}>
          <AppText style={styles.heading}>
            Recent Chats
          </AppText>

          <AppText
            style={styles.history}
            onPress={() =>
              router.push(
                "/(farmer)/ai/history"
              )
            }
          >
            View All
          </AppText>
        </View>

        {conversations.map(
          (item: AIConversation) => (
            <AIConversationCard
              key={item.id}
              item={item}
              onPress={() =>
                router.push({
                  pathname:
                    "/(farmer)/ai/conversation",
                  params: {
                    id: item.id,
                  },
                })
              }
            />
          )
        )}
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 22,
    marginBottom: 14,
  },

  row: {
    marginTop: 24,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  history: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});