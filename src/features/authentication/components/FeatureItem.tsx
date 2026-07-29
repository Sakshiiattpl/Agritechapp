import React from "react";

import {
  View,
  StyleSheet,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import { WelcomeFeature } from "../types/welcome.types";

interface Props {
  item: WelcomeFeature;
}

export default function FeatureItem({
  item,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: item.color,
            },
          ]}
        >
          <AppText style={styles.icon}>
            {item.icon}
          </AppText>
        </View>

        <View style={styles.content}>
          <AppText
            weight="bold"
            style={styles.title}
          >
            {item.title}
          </AppText>

          <AppText
            style={styles.description}
          >
            {item.description}
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    padding: 14,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  icon: {
    fontSize: 24,
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    marginBottom: 4,
  },

  description: {
    color: "#666",
    fontSize: 13,
    lineHeight: 20,
  },
});