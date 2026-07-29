import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

interface Props {
  value: number;
}

export default function ConfidenceBar({
  value,
}: Props) {
  const percentage = Math.max(
    0,
    Math.min(100, value)
  );

  const getColor = () => {
    if (percentage >= 90) {
      return "#2E7D32";
    }

    if (percentage >= 70) {
      return "#FB8C00";
    }

    return "#E53935";
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppText style={styles.label}>
          AI Confidence
        </AppText>

        <AppText
          style={[
            styles.value,
            {
              color: getColor(),
            },
          ]}
        >
          {percentage}%
        </AppText>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.progress,
            {
              width: `${percentage}%`,
              backgroundColor: getColor(),
            },
          ]}
        />
      </View>

      <AppText style={styles.caption}>
        {percentage >= 90
          ? "Excellent prediction accuracy."
          : percentage >= 70
          ? "Good prediction accuracy."
          : "Low confidence. Capture a clearer image."}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    marginBottom: 12,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  label: {
    fontSize: 15,
    fontWeight: "700",
  },

  value: {
    fontSize: 16,
    fontWeight: "800",
  },

  track: {
    width: "100%",
    height: 10,
    backgroundColor: "#E0E0E0",
    borderRadius: 999,
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    borderRadius: 999,
  },

  caption: {
    marginTop: 8,
    fontSize: 13,
    color: "#757575",
  },
});