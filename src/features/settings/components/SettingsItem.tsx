import React from "react";

import {
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppText,
} from "@/components/ui";

import type {
  SettingsItem,
} from "../types";

interface Props {
  item: SettingsItem;
  onPress?: () => void;
}

export default function SettingsItem({
  item,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor:
              item.color + "20",
          },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={22}
          color={item.color}
        />
      </View>

      <View style={styles.content}>
        <AppText style={styles.title}>
          {item.title}
        </AppText>

        {!!item.subtitle && (
          <AppText style={styles.subtitle}>
            {item.subtitle}
          </AppText>
        )}
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#999"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
  },

  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginLeft: 14,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
  },

  subtitle: {
    marginTop: 3,
    color: "#777",
    fontSize: 13,
  },
});