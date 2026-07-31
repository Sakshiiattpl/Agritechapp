import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  FarmInfo,
} from "../types";

interface Props {
  farm: FarmInfo;
}

export default function FarmInfoCard({
  farm,
}: Props) {
  return (
    <AppCard>
      <AppText style={styles.heading}>
        Farm Information
      </AppText>

      <InfoRow
        label="Crop"
        value={farm.crop}
      />

      <InfoRow
        label="Area"
        value={farm.area}
      />

      <InfoRow
        label="Season"
        value={farm.season}
      />

      <InfoRow
        label="Irrigation"
        value={farm.irrigation}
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
      <AppText>{label}</AppText>

      <AppText style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  value: {
    fontWeight: "700",
    color: "#2E7D32",
  },
});