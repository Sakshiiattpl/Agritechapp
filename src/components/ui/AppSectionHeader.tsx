import React from "react";
import { StyleSheet, View } from "react-native";
import AppText from "./AppText";

interface Props {
  title: string;
  subtitle?: string;
  rightComponent?: React.ReactNode;
}

export default function AppSectionHeader({
  title,
  subtitle,
  rightComponent,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <AppText style={styles.title}>
          {title}
        </AppText>

        {subtitle && (
          <AppText style={styles.subtitle}>
            {subtitle}
          </AppText>
        )}
      </View>

      {rightComponent}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 4,
    color: "#777",
    fontSize: 14,
  },
});