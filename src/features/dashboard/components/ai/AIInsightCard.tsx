import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { AppText } from "@/components/ui";

import {
  COLORS,
  SPACING,
  RADIUS,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/theme/theme";

interface Props {
  title: string;
  message: string;
  actionText?: string;
  route?: string;       // 👈 optional, default "/ai"
  onPress?: () => void; // 👈 agar diya to isse priority milegi (route ignore hoga)
}

export default function AIInsightCard({
  title,
  message,
  actionText = "View Recommendation",
  route = "/ai",
  onPress,
}: Props) {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(route as any);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={handlePress}
    >
      {/* Left */}
      <View style={styles.left}>
        <View style={styles.badge}>
          <Ionicons name="sparkles" size={18} color="#fff" />
          <AppText style={styles.badgeText}>AI Insight</AppText>
        </View>

        <AppText style={styles.title}>{title}</AppText>

        <AppText style={styles.message}>{message}</AppText>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={handlePress}
        >
          <AppText style={styles.buttonText}>{actionText}</AppText>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Right */}
      <View style={styles.right}>
        <View style={styles.circle}>
          <Ionicons name="leaf" size={60} color="#4CAF50" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    flexDirection: "row",
    marginBottom: 24,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 5,
  },

  left: {
    flex: 1,
    justifyContent: "center",
  },

  right: {
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 14,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  badgeText: {
    color: "#2E7D32",
    marginLeft: 6,
    fontSize: 12,
    fontWeight: "700",
  },

  title: {
    marginTop: 14,
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
  },

  message: {
    marginTop: 8,
    color: "#666",
    lineHeight: 22,
  },

  button: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    marginRight: 8,
  },

  circle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F2F9F2",
    justifyContent: "center",
    alignItems: "center",
  },
});