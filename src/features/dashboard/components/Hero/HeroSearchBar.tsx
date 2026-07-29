import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AppText } from "@/components/ui";
import { COLORS, RADIUS, FONT_SIZE } from "@/theme/theme";

export default function HeroSearchBar() {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push("/explore")}
    >
      <View style={styles.container}>
        <Ionicons name="search-outline" size={20} color={COLORS.surface} />
        <AppText style={styles.text}>
          Search crops, schemes, experts...
        </AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    marginLeft: 10,
    color: COLORS.surface,
    opacity: 0.95,
    fontSize: FONT_SIZE.sm,
  },
});