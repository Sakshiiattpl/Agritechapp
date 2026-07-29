import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  onRefresh?: () => void;
}

export default function IrrigationEmptyState({
  onRefresh,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons
          name="water-outline"
          size={72}
          color="#90A4AE"
        />
      </View>

      <AppText style={styles.title}>
        No Irrigation Data Available
      </AppText>

      <AppText style={styles.description}>
        Irrigation information is currently
        unavailable. Please check your field
        settings or refresh to load the latest
        irrigation data.
      </AppText>

      <AppButton
        title="Refresh Data"
        onPress={onRefresh}
        style={styles.button}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
    borderRadius: 22,
    marginVertical: 20,
  },

  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#ECEFF1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 12,
  },

  button: {
    minWidth: 180,
  },
});