import React from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { AppText } from "@/components/ui";

import { QuickAction } from "../types";

import {
  COLORS,
  SPACING,
  RADIUS,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/theme/theme";

interface Props {
  items: QuickAction[];
}

export default function QuickAccessRow({ items }: Props) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppText style={styles.title}>
          Quick Access
        </AppText>

        <TouchableOpacity>
          <AppText style={styles.viewAll}>
            View All
          </AppText>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            activeOpacity={0.8}
            onPress={() => router.push(item.route as any)}
          >
            <View style={styles.iconCircle}>
              <Ionicons
                name={item.icon as any}
                size={24}
                color={COLORS.primary}
              />
            </View>

            <AppText
              style={styles.label}
              numberOfLines={2}
            >
              {item.title}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },

  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },

  viewAll: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  item: {
    width: "23%",
    alignItems: "center",
  },

  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primaryTint,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  label: {
    textAlign: "center",
    fontSize: FONT_SIZE.xs,
    color: COLORS.textPrimary,
  },
});