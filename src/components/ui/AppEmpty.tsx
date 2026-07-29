import React from "react";
import {
  StyleSheet,
  View,
} from "react-native";

import AppText from "./AppText";
import AppButton from "./AppButton";

import { Colors, Spacing } from "@/theme";

interface AppEmptyProps {
  title?: string;
  description?: string;
  buttonTitle?: string;
  onPress?: () => void;
}

export default function AppEmpty({
  title = "No Data Found",
  description = "There is nothing available here.",
  buttonTitle,
  onPress,
}: AppEmptyProps) {
  return (
    <View style={styles.container}>
      <AppText
        size="h4"
        weight="bold"
        align="center"
      >
        {title}
      </AppText>

      <AppText
        align="center"
        color={Colors.textSecondary}
        style={styles.description}
      >
        {description}
      </AppText>

      {buttonTitle && onPress && (
        <AppButton
          title={buttonTitle}
          onPress={onPress}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xxl,
  },

  description: {
    marginVertical: Spacing.lg,
  },
});