import React from "react";

import {
    ScrollView,
    View,
    StyleSheet,
    Platform,
} from "react-native";

import {
    AppButton,
    AppText,
} from "@/components/ui";

import WelcomeHero from "../components/WelcomeHero";
import FeatureItem from "../components/FeatureItem";
import SocialLoginButton from "../components/SocialButton";

import {
    WELCOME_FEATURES,
} from "../data/welcomeFeatures";

import useWelcome from "../hooks/useWelcome";

export default function WelcomeScreen() {
    const {
        continueWithMobile,
        continueWithGoogle,
        continueWithApple,
        isIOS,
    } = useWelcome();

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
        >
            <WelcomeHero />

            <View style={styles.features}>
                {WELCOME_FEATURES.map(item => (
                    <FeatureItem
                        key={item.id}
                        item={item}
                    />
                ))}
            </View>

            <View style={styles.buttons}>
                <AppButton
                    title="Continue with Mobile Number"
                    onPress={continueWithMobile}
                />

                <View style={styles.dividerContainer}>
                    <View style={styles.line} />

                    <AppText style={styles.or}>
                        OR
                    </AppText>

                    <View style={styles.line} />
                </View>

                <SocialLoginButton
                    provider="google"
                    title="Continue with Google"
                    onPress={continueWithGoogle}
                />

                {isIOS && (
                    <SocialLoginButton
                        provider="apple"
                        title="Continue with Apple"
                        onPress={continueWithApple}
                    />
                )}
            </View>

            <View style={styles.footer}>
                <AppText style={styles.terms}>
                    By continuing you agree to our
                </AppText>

                <AppText style={styles.links}>
                    Terms of Service & Privacy Policy
                </AppText>

                <AppText style={styles.version}>
                    ATTPL Agritech v1.0.0
                </AppText>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },

    content: {
        paddingBottom: 40,
    },

    features: {
        paddingHorizontal: 20,
        marginTop: 10,
    },

    buttons: {
        paddingHorizontal: 20,
        marginTop: 20,
    },

    dividerContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 22,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#E5E5E5",
    },

    or: {
        marginHorizontal: 14,
        color: "#777",
        fontWeight: "600",
    },

    footer: {
        alignItems: "center",
        marginTop: 28,
        paddingHorizontal: 20,
    },

    terms: {
        color: "#666",
        textAlign: "center",
    },

    links: {
        marginTop: 6,
        color: "#2E7D32",
        fontWeight: "700",
        textAlign: "center",
    },

    version: {
        marginTop: 18,
        color: "#999",
        fontSize: 12,
    },
});