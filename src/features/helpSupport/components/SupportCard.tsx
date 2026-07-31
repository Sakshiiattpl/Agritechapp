import React from "react";

import {
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  SupportOption,
} from "../types";

interface Props {
  item: SupportOption;
  onPress: () => void;
}

export default function SupportCard({
  item,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
    >
      <AppCard style={styles.card}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: `${item.color}20`,
            },
          ]}
        >
          <Ionicons
            name={item.icon}
            size={26}
            color={item.color}
          />
        </View>

        <View style={styles.content}>
          <AppText style={styles.title}>
            {item.title}
          </AppText>

          <AppText style={styles.subtitle}>
            {item.subtitle}
          </AppText>
        </View>

        <Ionicons
          name="chevron-forward"
          size={20}
          color="#999"
        />
      </AppCard>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginLeft: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 4,
    color: "#777",
    fontSize: 13,
  },
});