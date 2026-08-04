import React from 'react';
import {
    Pressable,
    StyleSheet,
    View,
    useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui';

import type { AIQuickAction } from '../types';

interface Props {
    item: AIQuickAction;
    onPress: () => void;
}

export default function AIQuickActionCard({
                                              item,
                                              onPress,
                                          }: Props) {
    const { width } = useWindowDimensions();

    const isTablet = width >= 768;
    const cardWidth = isTablet ? '31%' : '48%';

    return (
        <View style={[styles.wrapper, { width: cardWidth }]}>
            <Pressable
                onPress={onPress}
                accessibilityRole='button'
                style={({ pressed }) => [
                    styles.card,
                    pressed && styles.pressed,
                ]}
            >
                <View
                    style={[
                        styles.iconContainer,
                        {
                            backgroundColor: `${item.color}15`,
                        },
                    ]}
                >
                    <Ionicons
                        name={item.icon}
                        size={28}
                        color={item.color}
                    />
                </View>

                <AppText
                    style={styles.title}
                    numberOfLines={2}
                >
                    {item.title}
                </AppText>

                <View style={styles.footer}>
                    <AppText style={styles.actionText}>
                        Open
                    </AppText>

                    <Ionicons
                        name='arrow-forward'
                        size={16}
                        color='#16A34A'
                    />
                </View>

                <View
                    style={[
                        styles.accent,
                        {
                            backgroundColor: item.color,
                        },
                    ]}
                />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 14,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 18,
        minHeight: 160,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        justifyContent: 'space-between',
        overflow: 'hidden',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 3,
    },

    pressed: {
        transform: [{ scale: 0.98 }],
        opacity: 0.96,
    },

    iconContainer: {
        width: 54,
        height: 54,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        marginTop: 16,
        fontSize: 16,
        lineHeight: 22,
        fontWeight: '700',
        color: '#111827',
        flex: 1,
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
    },

    actionText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#16A34A',
    },

    accent: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 4,
    },
});