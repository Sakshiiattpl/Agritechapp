import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { AppText } from "@/components/ui";

import { ActivityItem } from "../types";

interface Props {
  items: ActivityItem[];
}

export default function RecentActivitiesList({ items }: Props) {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <AppText style={styles.title}>Recent Activities</AppText>
        <TouchableOpacity onPress={() => router.push("/activity" as any)}>
          <AppText style={styles.viewAll}>View All →</AppText>
        </TouchableOpacity>
      </View>

      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          <Ionicons name="checkmark-circle" size={18} color="#2E7D32" />
          <View style={styles.rowText}>
            <AppText style={styles.rowTitle}>{item.title}</AppText>
          </View>
          <AppText style={styles.rowTime}>{item.time}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  viewAll: {
    fontSize: 12,
    color: "#2E7D32",
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  rowText: {
    flex: 1,
    marginLeft: 10,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  rowTime: {
    fontSize: 11,
    color: "#9E9E9E",
  },
});