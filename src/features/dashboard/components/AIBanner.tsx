import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { AppText } from "@/components/ui";

interface Props {
  suggestion: string;
}

export default function AIBanner({ suggestion }: Props) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push("/ai" as any)}
    >
      <View style={styles.iconWrap}>
        <Ionicons name="sparkles" size={22} color="#7E57C2" />
      </View>

      <View style={styles.textWrap}>
        <AppText style={styles.label}>AI Suggestion</AppText>
        <AppText style={styles.title}>{suggestion}</AppText>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#7E57C2" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3E5F5",
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },

  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  textWrap: {
    flex: 1,
  },

  label: {
    fontSize: 12,
    color: "#7E57C2",
    fontWeight: "600",
  },

  title: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
  },
});