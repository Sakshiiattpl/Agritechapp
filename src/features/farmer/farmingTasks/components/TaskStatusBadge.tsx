import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

interface Props {
  status: "Pending" | "In Progress" | "Completed";
}

export default function TaskStatusBadge({
  status,
}: Props) {
  const backgroundColor =
    status === "Completed"
      ? "#E8F5E9"
      : status === "In Progress"
      ? "#FFF3E0"
      : "#FBE9E7";

  const textColor =
    status === "Completed"
      ? "#2E7D32"
      : status === "In Progress"
      ? "#EF6C00"
      : "#D84315";

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor,
        },
      ]}
    >
      <AppText
        style={[
          styles.text,
          {
            color: textColor,
          },
        ]}
      >
        {status}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  text: {
    fontSize: 12,
    fontWeight: "700",
  },
});