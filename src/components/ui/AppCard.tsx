import React, {ReactNode} from "react";
import {
    View,
    StyleSheet,
    Pressable,
    StyleProp,
    ViewStyle,
} from "react-native";

import {
    Colors,
    Radius,
    Shadows,
    Spacing,
} from "@/theme";

interface AppCardProps {
    children: ReactNode,
    style?: StyleProp<ViewStyle>,
    onPress?: () => void,
    padding?: number,
    shadow?: keyof typeof Shadows,
    bordered?: boolean,
    accessible?: boolean
}

export default function AppCard({
                                    children,
                                    style,
                                    onPress,
                                    padding = Spacing.lg,
                                    shadow = "sm",
                                    bordered = false,
                                    accessible
                                }: AppCardProps) {
    const cardStyle = [
        styles.card,

        Shadows[shadow],

        bordered && styles.border,

        {
            padding,
        },

        style,
    ];

    if (onPress) {
        return (
            <Pressable
                android_ripple={{
                    color: Colors.gray100,
                }}
                onPress={onPress}
                style={cardStyle}
            >
                {children}
            </Pressable>
        );
    }

    return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,

        borderRadius: Radius.card,

        marginVertical: Spacing.sm,
    },

    border: {
        borderWidth: 1,

        borderColor: Colors.border,
    },
});