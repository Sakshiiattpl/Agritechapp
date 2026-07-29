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
  title?: string;

  description?: string;

  buttonTitle?: string;

  onPress?: () => void;
}

export default function TaskEmptyState({
  title = "No Tasks Found",
  description = "There are no farming tasks matching your current filters. Try changing the category or status filter.",
  buttonTitle = "Refresh",
  onPress,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons
          name="clipboard-outline"
          size={72}
          color="#BDBDBD"
        />
      </View>

      <AppText style={styles.title}>
        {title}
      </AppText>

      <AppText style={styles.description}>
        {description}
      </AppText>

      {onPress && (
        <AppButton
          title={buttonTitle}
          onPress={onPress}
          style={styles.button}
        />
      )}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    paddingHorizontal: 24,
    borderRadius: 20,
    marginVertical: 20,
  },

  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    textAlign: "center",
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#757575",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },

  button: {
    minWidth: 160,
  },
});