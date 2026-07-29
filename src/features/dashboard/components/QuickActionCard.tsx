import React from "react";

import {
  TouchableOpacity,
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import {
  QuickAction,
} from "../types";

interface Props {
  item: QuickAction;

  onPress?: () => void;
}

export default function QuickActionCard({
  item,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.wrapper}
    >
      <AppCard style={styles.card}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: item.color,
            },
          ]}
        >
          <Ionicons
            name={item.icon as any}
            size={26}
            color="#FFFFFF"
          />
        </View>

        <AppText style={styles.title}>
          {item.title}
        </AppText>

        {!!item.subtitle && (
          <AppText style={styles.subtitle}>
            {item.subtitle}
          </AppText>
        )}
      </AppCard>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "48%",

    marginBottom: 16,
  },

  card: {
    alignItems: "center",

    paddingVertical: 20,
  },

  iconContainer: {
    width: 58,

    height: 58,

    borderRadius: 16,

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 12,
  },

  title: {
    fontSize: 15,

    fontWeight: "700",

    textAlign: "center",
  },

  subtitle: {
    fontSize: 12,

    color: "#666",

    marginTop: 4,

    textAlign: "center",
  },
});