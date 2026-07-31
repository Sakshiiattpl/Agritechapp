import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  ProfileMenu,
} from "../types";

interface Props {
  item: ProfileMenu;
  onPress?: () => void;
}

export default function ProfileMenuCard({
  item,
  onPress,
}: Props) {
  return (
    <AppCard
      style={styles.card}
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
          size={24}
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
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  iconBox: {
    width: 50,
    height: 50,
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
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 4,
    color: "#777",
  },
});