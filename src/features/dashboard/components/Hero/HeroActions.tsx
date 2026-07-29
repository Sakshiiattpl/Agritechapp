import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

interface Props {
  notificationCount?: number;
}

export default function HeroActions({
  notificationCount = 0,
}: Props) {
  const router = useRouter();

  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.icon}
        onPress={() => router.push("/notifications")}
      >
        <Ionicons
          name="notifications-outline"
          size={22}
          color="#FFF"
        />

        {notificationCount > 0 && (
          <View style={styles.badge} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.icon}
        onPress={() => router.push("/profile")}
      >
        <Ionicons
          name="person-outline"
          size={22}
          color="#FFF"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },

  icon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginLeft: 10,
    backgroundColor: "rgba(255,255,255,.18)",
    justifyContent: "center",
    alignItems: "center",
  },

  badge: {
    position: "absolute",
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF3B30",
  },
});