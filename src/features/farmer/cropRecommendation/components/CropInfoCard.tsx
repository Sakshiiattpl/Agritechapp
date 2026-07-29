import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  season: string;
  soilType: string;
  waterRequirement: string;
  duration: string;
  profitability: string;
}

export default function CropInfoCard({
  season,
  soilType,
  waterRequirement,
  duration,
  profitability,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <InfoRow
        label="Season"
        value={season}
      />

      <InfoRow
        label="Soil Type"
        value={soilType}
      />

      <InfoRow
        label="Water"
        value={waterRequirement}
      />

      <InfoRow
        label="Duration"
        value={duration}
      />

      <InfoRow
        label="Profitability"
        value={profitability}
      />
    </AppCard>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <AppText style={styles.label}>
        {label}
      </AppText>

      <AppText style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F2",
  },

  label: {
    color: "#666",
  },

  value: {
    fontWeight: "700",
  },
});