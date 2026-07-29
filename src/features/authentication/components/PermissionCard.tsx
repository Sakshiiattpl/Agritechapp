import React from "react";
import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { AppText } from "@/components/ui";

interface Props {
  title: string;
  description: string;
  icon: string;
  selected: boolean;
  onPress: () => void;
}

export default function PermissionCard({
  title,
  description,
  icon,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable
      style={[
        styles.card,
        selected && styles.selectedCard,
      ]}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <AppText style={styles.icon}>
          {icon}
        </AppText>
      </View>

      <View style={styles.content}>
        <AppText style={styles.title}>
          {title}
        </AppText>

        <AppText style={styles.description}>
          {description}
        </AppText>
      </View>

      <View
        style={[
          styles.checkbox,
          selected && styles.checkboxSelected,
        ]}
      >
        {selected && (
          <AppText style={styles.check}>
            ✓
          </AppText>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },

  selectedCard: {
    borderColor: "#16A34A",
    backgroundColor: "#F0FDF4",
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    fontSize: 24,
  },

  content: {
    flex: 1,
    marginHorizontal: 16,
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },

  description: {
    marginTop: 4,
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },

  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
  },

  checkboxSelected: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },

  check: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
});