import React from "react";

import {
  FlatList,
  Pressable,
  StyleSheet,
} from "react-native";

import {
  AppText,
} from "@/components/ui";

import type {
  SchemeCategory,
} from "../types";

interface Props {
  categories: SchemeCategory[];
  selected: string;
  onChange: (value: string) => void;
}

export default function SchemeCategoryBar({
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
                styles.activeItem,
            ]}
          >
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
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#ECECEC",
    marginRight: 10,
  },

  activeItem: {
    backgroundColor: "#2E7D32",
  },

  text: {
    fontWeight: "600",
  },

  activeText: {
    color: "#FFF",
  },
});