import React from "react";

import {
  View,
  StyleSheet,
  ViewStyle,
} from "react-native";

interface AppGridProps {
  children: React.ReactNode;

  columns?: number;

  spacing?: number;

  style?: ViewStyle;
}

export default function AppGrid({
  children,
  spacing = 16,
  style,
}: AppGridProps) {
  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",
  },
});