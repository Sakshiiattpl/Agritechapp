import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  AppBadge,
  AppCard,
  AppText,
} from "@/components/ui";

import ConfidenceBar from "./ConfidenceBar";

interface Props {
  result: {
    disease: string;
    confidence: number;
    severity: string;
    crop: string;
    stage: string;
  };
}

export default function ScanResultCard({
  result,
}: Props) {
  const severityColor =
    result.severity === "High"
      ? "error"
      : result.severity === "Medium"
      ? "warning"
      : "success";

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.icon}>
          <Ionicons
            name="analytics"
            size={26}
            color="#2E7D32"
          />
        </View>

        <View style={styles.info}>
          <AppText style={styles.title}>
            {result.disease}
          </AppText>

          <AppText style={styles.subtitle}>
            AI Prediction Result
          </AppText>
        </View>

        <AppBadge
          label={result.severity}
          variant={severityColor as any}
        />
      </View>

      <ConfidenceBar
        value={result.confidence}
      />

      <View style={styles.grid}>
        <View style={styles.item}>
          <AppText style={styles.label}>
            Crop
          </AppText>

          <AppText style={styles.value}>
            {result.crop}
          </AppText>
        </View>

        <View style={styles.item}>
          <AppText style={styles.label}>
            Stage
          </AppText>

          <AppText style={styles.value}>
            {result.stage}
          </AppText>
        </View>
      </View>

      <View style={styles.footer}>
        <Ionicons
          name="checkmark-circle"
          size={18}
          color="#2E7D32"
        />

        <AppText style={styles.footerText}>
          AI analysis completed successfully.
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
  },

  subtitle: {
    marginTop: 4,
    color: "#757575",
  },

  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  item: {
    flex: 1,
  },

  label: {
    color: "#757575",
    fontSize: 13,
    marginBottom: 4,
  },

  value: {
    fontSize: 16,
    fontWeight: "700",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },

  footerText: {
    marginLeft: 8,
    color: "#2E7D32",
    fontWeight: "600",
  },
});