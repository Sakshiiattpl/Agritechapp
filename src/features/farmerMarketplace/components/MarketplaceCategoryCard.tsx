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
  MarketplaceCategory,
} from "../types";

interface Props {
  item: MarketplaceCategory;
  selected: boolean;
  onPress: () => void;
}

export default function MarketplaceCategoryCard({
  item,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard
        style={[
          styles.card,
          selected &&
            styles.selectedCard,
        ]}
      >
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: selected
                ? "#FFFFFF30"
                : `${item.color}20`,
            },
          ]}
        >
          <Ionicons
            name={item.icon}
            size={26}
            color={
              selected
                ? "#FFF"
                : item.color
            }
          />
        </View>

        <AppText
          style={[
            styles.title,
            selected &&
              styles.selectedText,
          ]}
          numberOfLines={1}
        >
          {item.title}
        </AppText>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    marginRight: 12,
    borderRadius: 18,
  },

  selectedCard: {
    backgroundColor: "#2E7D32",
  },

  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },

  selectedText: {
    color: "#FFF",
  },
});