import React from "react";
import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui";
import { CropAdvisory } from "../types";

interface Props {
  item: CropAdvisory;
}

export default function CropRecommendationCard({
  item,
}: Props) {
  return (
    <View style={styles.card}>
      <AppText   size="lg"
  weight="semiBold">
        {item.crop}
      </AppText>

      <AppText   size="lg"
  weight="semiBold">
        {item.title}
      </AppText>

      <AppText color="secondary">
        {item.description}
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