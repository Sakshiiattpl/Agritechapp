import React, { useState } from "react";

import {
  LayoutAnimation,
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
  FAQ,
} from "../types";

interface Props {
  item: FAQ;
}

export default function FAQCard({
  item,
}: Props) {
  const [expanded, setExpanded] =
    useState(false);

  const toggle = () => {
    LayoutAnimation.configureNext(
      LayoutAnimation.Presets.easeInEaseOut
    );

    setExpanded(!expanded);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={toggle}
    >
      <AppCard style={styles.card}>
        <View style={styles.header}>
          <AppText style={styles.question}>
            {item.question}
          </AppText>

          <Ionicons
            name={
              expanded
                ? "chevron-up"
                : "chevron-down"
            }
            size={20}
            color="#666"
          />
        </View>

        {expanded && (
          <AppText style={styles.answer}>
            {item.answer}
          </AppText>
        )}
      </AppCard>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  question: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    marginRight: 12,
  },

  answer: {
    marginTop: 12,
    lineHeight: 22,
    color: "#666",
  },
});