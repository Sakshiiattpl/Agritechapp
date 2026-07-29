import React from "react";

import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppBadge,
  AppText,
} from "@/components/ui";

import type {
  Disease,
} from "../types";

interface Props {
  item: Disease;

  onPress: () => void;
}

const severityColor = (
  severity: Disease["severity"]
) => {
  switch (severity) {
    case "High":
      return "#E53935";

    case "Medium":
      return "#FB8C00";

    default:
      return "#43A047";
  }
};

export default function DiseaseCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="bug"
              size={24}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.info}>
            <AppText style={styles.title}>
              {item.name}
            </AppText>

            <AppText style={styles.crop}>
              {item.crop}
            </AppText>
          </View>

          <AppBadge
            label={item.severity}
            backgroundColor={severityColor(
              item.severity
            )}
            textColor="#FFFFFF"
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.footer}>
          <View style={styles.row}>
            <Ionicons
              name="medical"
              size={18}
              color="#43A047"
            />

            <AppText style={styles.symptoms}>
              {item.symptoms.length} Symptoms
            </AppText>
          </View>

          <View style={styles.row}>
            <AppText style={styles.link}>
              View Details
            </AppText>

            <Ionicons
              name="chevron-forward"
              size={18}
              color="#43A047"
            />
          </View>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#43A047",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
  },

  crop: {
    marginTop: 4,
    color: "#757575",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 16,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  symptoms: {
    marginLeft: 6,
    color: "#555",
  },

  link: {
    color: "#43A047",
    fontWeight: "700",
    marginRight: 2,
  },
});