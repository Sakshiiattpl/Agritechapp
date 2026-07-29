import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { AppText } from "@/components/ui";

import { ServiceItem } from "../types";

import {
  COLORS,
  SPACING,
  RADIUS,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/theme/theme";

interface Props {
  items: ServiceItem[];
}

export default function ServicesGrid({ items }: Props) {
  const router = useRouter();

  return (
    <View style={styles.container}>
    <View style={styles.grid}>
  {items.map((item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => router.push(item.route as any)}
    >
      <View
        style={[
          styles.iconWrap,
          {
            backgroundColor: item.color,
          },
        ]}
      >
        <Ionicons
          name={item.icon as any}
          size={28}
          color="#FFFFFF"
        />
      </View>

      <AppText style={styles.cardTitle}>
        {item.title}
      </AppText>

      <AppText style={styles.subtitle}>
        {item.subtitle}
      </AppText>

      <View style={styles.arrow}>
        <Ionicons
          name="arrow-forward"
          size={16}
          color={COLORS.primary}
        />
      </View>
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
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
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

 grid: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
},

card: {
  width: "48%",
  backgroundColor: "#FFFFFF",
  borderRadius: 22,
  padding: 18,
  marginBottom: 16,

  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 4,
  },

  elevation: 4,
},

iconWrap: {
  width: 56,
  height: 56,
  borderRadius: 18,
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 14,
},

cardTitle: {
  fontSize: 15,
  fontWeight: "700",
  color: COLORS.textPrimary,
},

subtitle: {
  marginTop: 4,
  color: COLORS.textSecondary,
  fontSize: 12,
},

arrow: {
  alignSelf: "flex-end",
  marginTop: 12,
},
});