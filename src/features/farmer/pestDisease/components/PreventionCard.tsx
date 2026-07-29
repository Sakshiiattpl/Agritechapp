import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  prevention: string[];
}

export default function PreventionCard({
  prevention,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <Ionicons
          name="shield-checkmark"
          size={22}
          color="#2E7D32"
        />

        <AppText style={styles.title}>
          Prevention
        </AppText>
      </View>

      {prevention.map((item, index) => (
        <View
          key={index}
          style={styles.row}
        >
          <View style={styles.icon}>
            <Ionicons
              name="checkmark"
              size={12}
              color="#FFFFFF"
            />
          </View>

          <AppText style={styles.text}>
            {item}
          </AppText>
        </View>
      ))}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    backgroundColor: "#F1F8E9",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
    color: "#1B5E20",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  icon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#43A047",
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    lineHeight: 22,
    color: "#424242",
  },
});