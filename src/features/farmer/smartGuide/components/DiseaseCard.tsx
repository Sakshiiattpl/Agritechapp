import React from "react";
import { StyleSheet, View } from "react-native";

import { AppBadge, AppText } from "@/components/ui";
import { PestDisease } from "../types";

interface Props {
  item: PestDisease;
}

export default function DiseaseCard({
  item,
}: Props) {
  return (
    <View style={styles.card}>
      <AppText   size="lg"
  weight="semiBold">
        {item.name}
      </AppText>

      <AppBadge
        label={item.severity}
      />

      <AppText color="secondary">
        {item.solution}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
});