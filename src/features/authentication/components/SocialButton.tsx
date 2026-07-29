import React from "react";

import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";

import { SocialProvider } from "../types/social.types";

interface Props {
  provider: SocialProvider;

  // Optional now: pass a title for the full-width labeled pill (e.g. a
  // dedicated "Continue with Google" screen), or omit it for the compact
  // circular icon-only button used in the AUTH-007 login row.
  title?: string;

  onPress: () => void;

  disabled?: boolean;
}

// Vector icons instead of emoji: emoji rendering is inconsistent across
// Android/iOS/web, and it's why Apple was showing blank (no emoji was set).
const ICONS: Record<SocialProvider, keyof typeof Ionicons.glyphMap> = {
  google: "logo-google",
  apple: "logo-apple",
  facebook: "logo-facebook",
  mobile: "call",
};

const ICON_COLORS: Record<SocialProvider, string> = {
  google: "#EA4335",
  apple: "#111827",
  facebook: "#1877F2",
  mobile: "#166534",
};

export default function SocialLoginButton({
  provider,
  title,
  onPress,
  disabled = false,
}: Props) {
  const compact = !title;

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        compact ? styles.circleButton : styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <View style={styles.row}>
        <Ionicons
          name={ICONS[provider]}
          size={compact ? 24 : 22}
          color={ICON_COLORS[provider]}
          style={!compact && styles.icon}
        />

        {title ? (
          <AppText weight="bold" style={styles.title}>
            {title}
          </AppText>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 58,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6E6E6",
    justifyContent: "center",
    paddingHorizontal: 18,
    marginBottom: 14,
  },

  // Matches the design system's bordered "Icon Button" circle —
  // used for the compact Google/Facebook/Apple row on the login screen.
  circleButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6E6E6",
    justifyContent: "center",
    alignItems: "center",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    marginRight: 12,
  },

  title: {
    fontSize: 16,
  },

  pressed: {
    opacity: 0.8,
  },

  disabled: {
    opacity: 0.5,
  },
});