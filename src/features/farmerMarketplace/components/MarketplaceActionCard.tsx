import React from "react";

import {
  Pressable,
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

import type {
  MarketplaceAction,
} from "../types";

interface Props {
  item: MarketplaceAction;
  onPress: () => void;
}

export default function MarketplaceActionCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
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
            size={28}
            color={item.color}
          />
        </View>

        <AppText
          numberOfLines={2}
          style={styles.title}
        >
          {item.title}
        </AppText>

        <Ionicons
          name="chevron-forward"
          size={18}
          color="#BDBDBD"
          style={styles.arrow}
        />
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    minHeight: 130,
    padding: 16,
    borderRadius: 20,
    justifyContent: "space-between",
    marginRight: 14,
  },

  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
    lineHeight: 22,
  },

  arrow: {
    alignSelf: "flex-end",
    marginTop: 12,
  },
});