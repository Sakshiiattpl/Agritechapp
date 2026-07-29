import React from "react";

import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppCard, AppText } from "@/components/ui";

interface Props {
  stage: string;
}

export default function GrowthStageBadge({ stage }: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.iconWrap}>
        <Ionicons name="leaf" size={20} color="#2E7D32" />
      </View>

      <View>
        <AppText style={styles.label}>Growth Stage</AppText>
        <AppText style={styles.value}>{stage}</AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    backgroundColor: "#F3F9F1",
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E1F0DE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  label: {
    fontSize: 12,
    color: "#6E8A6C",
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B4620",
  },
});
