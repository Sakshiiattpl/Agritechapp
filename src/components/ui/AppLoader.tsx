import React from "react";

import {
  ActivityIndicator,
  StyleSheet,
  View,
} from "react-native";

import { Colors } from "@/theme";

interface Props {
  fullscreen?: boolean;

  color?: string;

  size?: "small" | "large";
}

export default function AppLoader({
  fullscreen = false,

  color = Colors.primary,

  size = "large",
}: Props) {
  return (
    <View
      style={[
        styles.container,

        fullscreen && styles.fullscreen,
      ]}
    >
      <ActivityIndicator
        color={color}
        size={size}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",

    alignItems: "center",
  },

  fullscreen: {
    flex: 1,
  },
});