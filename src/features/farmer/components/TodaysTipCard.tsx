import React from "react";

import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppCard, AppText } from "@/components/ui";
import type { TodaysTip } from "../types";

interface Props {
  data: TodaysTip;
}

export default function TodaysTipCard({ data }: Props) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.header}>Today's Tips</AppText>

      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <Ionicons
            name={(data.icon as any) ?? "bulb"}
            size={20}
            color="#2E7D32"
          />
        </View>

        <AppText style={styles.message}>{data.message}</AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    backgroundColor: "#F3F9F1",
  },
  header: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E1F0DE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  message: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: "#3A3A3A",
  },
});