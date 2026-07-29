import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

import AppText from "../AppText";

interface AppSectionProps {
  title: string;

  children: React.ReactNode;

  style?: ViewStyle;

  actionText?: string;

  onActionPress?: () => void;
}

export default function AppSection({
  title,
  children,
  style,
  actionText,
  onActionPress,
}: AppSectionProps) {
  return (
    <View
      style={[
        styles.container,
        style,
      ]}
    >
      <View style={styles.header}>
        <AppText style={styles.title}>
          {title}
        </AppText>

        {actionText && (
          <TouchableOpacity
            onPress={onActionPress}
          >
            <AppText style={styles.action}>
              {actionText}
            </AppText>
          </TouchableOpacity>
        )}
      </View>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },

  header: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: 14,
  },

  title: {
    fontSize: 18,

    fontWeight: "700",
  },

  action: {
    color: "#2E7D32",

    fontWeight: "600",
  },
});