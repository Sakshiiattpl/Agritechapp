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
  CalendarMonth,
} from "../types";

interface Props {
  months: CalendarMonth[];
  selected: string;
  onChange: (value: string) => void;
}

export default function MonthSelector({
  months,
  selected,
  onChange,
}: Props) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={months}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const active = item.name === selected;

        return (
          <Pressable
            onPress={() => onChange(item.name)}
            style={[
              styles.item,
              active && styles.activeItem,
            ]}
          >
            <AppText
              style={[
                styles.text,
                active && styles.activeText,
              ]}
            >
              {item.name}
            </AppText>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 8,
  },

  item: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: "#F3F3F3",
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