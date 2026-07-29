import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  progress: number;
}

export default function ProgressCard({
  progress,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <AppText style={styles.title}>
          Crop Progress
        </AppText>

        <AppText style={styles.percent}>
          {progress}%
        </AppText>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${progress}%`,
            },
          ]}
        />
      </View>

      <AppText style={styles.caption}>
        Current growth stage is progressing well.
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginVertical: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
  },

  percent: {
    fontSize: 17,
    fontWeight: "800",
    color: "#2E7D32",
  },

  track: {
    height: 10,
    borderRadius: 10,
    backgroundColor: "#E0E0E0",
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    backgroundColor: "#2E7D32",
    borderRadius: 10,
  },

  caption: {
    marginTop: 10,
    fontSize: 13,
    color: "#757575",
  },
});