import React, { useEffect, useRef } from 'react';
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    View,
} from 'react-native';
import { router } from 'expo-router';

import {
    AppHeader,
    AppRefreshContainer,
} from '@/components/ui';

import {
    AIChatBubble,
    AIInputBar,
} from '../components';

import useAIAssistant from '../hooks/useAIAssistant';

import type { AIMessage } from '../types';

export default function AIConversationScreen() {
    const {
        refreshing,
        refresh,
        messages,
        input,
        setInput,
        sendMessage,
    } = useAIAssistant();

    const flatListRef = useRef<FlatList<AIMessage>>(null);

    useEffect(() => {
        requestAnimationFrame(() => {
            flatListRef.current?.scrollToEnd({
                animated: true,
            });
        });
    }, [messages]);

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
            >
                <AppHeader
                    title='Kisan AI'
                    showBackButton
                    onBack={() => router.back()}
                />

                <View style={styles.chatContainer}>
                    <AppRefreshContainer
                        refreshing={refreshing}
                        onRefresh={refresh}
                        contentContainerStyle={styles.refreshContent}
                    >
                        <FlatList
                            ref={flatListRef}
                            data={messages}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <AIChatBubble item={item} />
                            )}
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps='handled'
                            contentContainerStyle={styles.listContent}
                            onContentSizeChange={() =>
                                flatListRef.current?.scrollToEnd({
                                    animated: true,
                                })
                            }
                        />
                    </AppRefreshContainer>
                </View>

                <View style={styles.inputContainer}>
                    <AIInputBar
                        value={input}
                        onChange={setInput}
                        onSend={sendMessage}
                    />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    chatContainer: {
        flex: 1,
    },

    refreshContent: {
        flexGrow: 1,
    },

    listContent: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 100,
    },

    inputContainer: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#E5E7EB',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingTop: 10,
        paddingBottom: Platform.OS === 'ios' ? 12 : 10,
    },
});