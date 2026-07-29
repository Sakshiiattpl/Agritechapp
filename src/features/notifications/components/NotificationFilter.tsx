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
  NotificationFilter,
} from "../types";

interface Props {
  filters: NotificationFilter[];
  selected: string;
  onChange: (
    value: string
  ) => void;
}

export default function NotificationFilterBar({
  filters,
  selected,
  onChange,
}: Props) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={
        false
      }
      data={filters}
      keyExtractor={(item) => item.id}
      renderItem={({
        item,
      }) => {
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
    marginRight: 10,
    backgroundColor: "#ECECEC",
  },

  active: {
    backgroundColor: "#2E7D32",
  },

  text: {
    fontWeight: "600",
  },

  activeText: {
    color: "#FFF",
  },
});