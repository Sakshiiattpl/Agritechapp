import React, {
  useMemo,
  useState,
} from "react";

import {
  FlatList,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppHeader,
  AppInput,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  AIConversationCard,
} from "../components";

import useAIAssistant from "../hooks/useAIAssistant";

import type {
  AIConversation,
} from "../types";

export default function AIHistoryScreen() {
  const {
    refreshing,
    refresh,
    conversations,
  } = useAIAssistant();

  const [search, setSearch] =
    useState("");

  const filtered =
    useMemo(() => {
      if (!search.trim()) {
        return conversations;
      }

      const keyword =
        search.toLowerCase();

      return conversations.filter(
        (item) =>
          item.title
            .toLowerCase()
            .includes(keyword) ||
          item.lastMessage
            .toLowerCase()
            .includes(keyword)
      );
    }, [
      conversations,
      search,
    ]);

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Chat History"
        showBackButton
        onBack={() => router.back()}
      />

      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={
          styles.content
        }
      >
        <AppInput
          placeholder="Search conversations..."
          value={search}
          onChangeText={setSearch}
        />

        <AppText style={styles.count}>
          {filtered.length} Conversations
        </AppText>

        <FlatList
          scrollEnabled={false}
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({
            item,
          }: {
            item: AIConversation;
          }) => (
            <AIConversationCard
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
          )}
        />
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F7F8FA",
    },

    content: {
      padding: 20,
      paddingBottom: 40,
    },

    count: {
      marginTop: 18,
      marginBottom: 16,
      color: "#666",
      fontWeight: "600",
    },
  });