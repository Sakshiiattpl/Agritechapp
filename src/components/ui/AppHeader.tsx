import React from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import AppText from "./AppText";
import { Colors, Spacing } from "@/theme";

interface AppHeaderProps {
  title: string;
  subtitle?: string;

  showBackButton?: boolean;

  onBack?: () => void;

  rightComponent?: React.ReactNode;

  style?: ViewStyle;
}
export default function AppHeader({
  title,
  subtitle,
  showBackButton = false,
  onBack,
  rightComponent,
  style,
}: AppHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        {showBackButton && (
  <TouchableOpacity
    onPress={onBack ?? (() => router.back())}
    style={styles.backButton}
  >
            <Ionicons
              name="arrow-back"
              size={24}
              color={Colors.textPrimary}
            />
          </TouchableOpacity>
        )}

        <View>
          <AppText
            size="h4"
            weight="bold"
          >
            {title}
          </AppText>

          {subtitle && (
            <AppText
              size="md"
              color={Colors.textSecondary}
            >
              {subtitle}
            </AppText>
          )}
        </View>
      </View>

      {rightComponent && (
        <View style={styles.right}>
          {rightComponent}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  backButton: {
    marginRight: Spacing.md,
    padding: Spacing.xs,
  },
  right: {
    marginLeft: Spacing.md,
  },
});