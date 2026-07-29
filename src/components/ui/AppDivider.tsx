import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { Colors, Spacing } from "@/theme";

interface AppDividerProps {
  style?: ViewStyle;
}

export default function AppDivider({ style }: AppDividerProps) {
  return <View style={[styles.divider, style]} />;
}

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: Spacing.lg,
  },
});