import React from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";

import { AppButton, AppText } from "@/components/ui";

import { LoginHeader, PhoneInput, SocialButton, LoginFooter } from "../components";

import { useLogin } from "../hooks";

export default function LoginScreen() {
    const { mobile, setMobile, loading, error, continueLogin } = useLogin();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.content}
            >
                <LoginHeader />

                <PhoneInput value={mobile} onChangeText={setMobile} />

                {/* `error` was already coming from useLogin but was never
            rendered — the field would fail validation with no feedback. */}
                {error ? <AppText style={styles.error}>{error}</AppText> : null}

                <AppText style={styles.forgot}>Forgot Password?</AppText>

                <AppButton
                    title="Login"
                    loading={loading}
                    onPress={continueLogin}
                    style={styles.loginButton}
                />

                <View style={styles.divider}>
                    <View style={styles.line} />
                    <AppText style={styles.or}>or continue with</AppText>
                    <View style={styles.line} />
                </View>

                {/* Reference shows compact circular icon buttons side by side,
            not stacked full-width labeled buttons. */}
                <View style={styles.socialRow}>
                    <SocialButton provider="google" onPress={() => {}} />
                    <SocialButton provider="facebook" onPress={() => {}} />
                    <SocialButton provider="apple" onPress={() => {}} />
                </View>

                <LoginFooter />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },

    content: {
        padding: 24,
        paddingTop: 60,
    },

    error: {
        marginTop: 8,
        color: "#DC2626",
        fontSize: 13,
    },

    forgot: {
        marginTop: 14,
        alignSelf: "flex-end",
        color: "#16A34A",
        fontWeight: "600",
    },

    loginButton: {
        marginTop: 28,
        height: 56,
        borderRadius: 16,
    },

    divider: {
        marginVertical: 30,
        flexDirection: "row",
        alignItems: "center",
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#E5E7EB",
    },

    or: {
        marginHorizontal: 12,
        color: "#6B7280",
    },

    socialRow: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 16,
        marginTop: 8,
    },
});