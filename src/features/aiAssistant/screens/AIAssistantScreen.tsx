import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';
import { router } from 'expo-router';

import {
  AppRefreshContainer,
  AppText,
} from '@/components/ui';

import {
  AIHeader,
  AIQuickAction,
  AISuggestionChip,
  AIConversationCard,
} from '../components';

import useAIAssistant from '../hooks/useAIAssistant';

import type {
  AIConversation,
  AIQuickAction as QuickAction,
  AISuggestion,
} from '../types';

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
          {/* Header */}
          <AIHeader />

          {/* Quick Actions */}
          <AppText style={styles.heading}>Quick actions</AppText>

          <View style={styles.grid}>
            {quickActions.map((item: QuickAction) => (
                <AIQuickAction
                    key={item.id}
                    item={item}
                    onPress={() =>
                        router.push('/(farmer)/ai/conversation')
                    }
                />
            ))}
          </View>

          {/* Suggestions */}
          <AppText style={styles.heading}>Suggestions</AppText>

          <View style={styles.grid}>
            {suggestions.map((item: AISuggestion) => (
                <AISuggestionChip
                    key={item.id}
                    item={item}
                    onPress={() =>
                        router.push('/(farmer)/ai/conversation')
                    }
                />
            ))}
          </View>

          {/* Recent Chats */}
          <View style={styles.row}>
            <AppText style={styles.heading}>Recent chats</AppText>

            <AppText
                style={styles.history}
                onPress={() =>
                    router.push('/(farmer)/ai/history')
                }
            >
              View all
            </AppText>
          </View>

          {conversations.length === 0 ? (
              <View style={styles.empty}>
                <AppText style={styles.emptyTitle}>
                  No conversations yet
                </AppText>

                <AppText style={styles.emptyText}>
                  Start a new AI conversation to get farming recommendations.
                </AppText>
              </View>
          ) : (
              conversations.map((item: AIConversation) => (
                  <AIConversationCard
                      key={item.id}
                      item={item}
                      onPress={() =>
                          router.push({
                            pathname: '/(farmer)/ai/conversation',
                            params: { id: item.id },
                          })
                      }
                  />
              ))
          )}
        </AppRefreshContainer>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    marginTop: 24,
    marginBottom: 16,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  row: {
    marginTop: 24,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  history: {
    color: '#16A34A',
    fontWeight: '700',
    fontSize: 14,
  },

  empty: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});