import React from "react";
import { StyleSheet, View } from "react-native";

import { AppBadge, AppText } from "@/components/ui";
import { FarmingTask } from "../types";

interface Props {
  item: FarmingTask;
}

export default function TaskCard({
  item,
}: Props) {
  return (
    <View style={styles.card}>
      <AppText   size="lg"
  weight="semiBold">
        {item.title}
      </AppText>

      <AppText color="secondary">
        {item.description}
      </AppText>

      <AppBadge
        label={item.status}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
});