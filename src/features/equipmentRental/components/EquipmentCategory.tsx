import React from "react";

import {
  FlatList,
  Pressable,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";

import type {
  EquipmentCategory,
} from "../types";

interface Props {
  categories: EquipmentCategory[];
  selected: string;
  onChange: (value: string) => void;
}

export default function EquipmentCategoryBar({
  categories,
  selected,
  onChange,
}: Props) {
  return (
    <FlatList
      horizontal
      data={categories}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => {
        const active =
          item.title === selected;

        return (
          <Pressable
            onPress={() =>
              onChange(item.title)
            }
            style={[
              styles.item,
              active &&
                styles.active,
            ]}
          >
            <Ionicons
              name={item.icon}
              size={18}
              color={
                active
                  ? "#FFF"
                  : item.color
              }
            />

            <AppText
              style={[
                styles.text,
                active &&
                  styles.activeText,
              ]}
            >
              {item.title}
            </AppText>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEE",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    marginRight: 10,
  },

  active: {
    backgroundColor: "#2E7D32",
  },

  text: {
    marginLeft: 8,
    fontWeight: "600",
  },

  activeText: {
    color: "#FFF",
  },
});