import React from "react";

import { View, StyleSheet, TouchableOpacity } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";

import { AppText } from "@/components/ui";

import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from "@/theme/theme";

const TABS = [
  { key: "home", label: "Home", icon: "home", route: "/" },
  { key: "services", label: "Services", icon: "grid-outline", route: "/services" },
  { key: "ai", label: "AI Assistant", icon: "sparkles-outline", route: "/ai" },
  { key: "market", label: "Market", icon: "storefront-outline", route: "/marketplace" },
  { key: "more", label: "More", icon: "menu-outline", route: "/more" },
] as const;

export default function BottomNavBar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const active = pathname === tab.route;

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tab}
            activeOpacity={0.7}
            onPress={() => router.push(tab.route as any)}
          >
            <Ionicons
              name={tab.icon as any}
              size={22}
              color={active ? COLORS.primaryLight : COLORS.textMuted}
            />
            <AppText
              style={[
                styles.label,
                active && styles.labelActive,
              ]}
            >
              {tab.label}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  tab: {
    flex: 1,
    alignItems: "center",
  },
  label: {
    marginTop: 3,
    fontSize: FONT_SIZE.xs - 1,
    color: COLORS.textMuted,
  },
  labelActive: {
    color: COLORS.primaryLight,
    fontWeight: FONT_WEIGHT.medium,
  },
});