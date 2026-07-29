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
  symptoms: string[];
}

export default function SymptomCard({
  symptoms,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <Ionicons
          name="medical"
          size={22}
          color="#E53935"
        />

        <AppText style={styles.title}>
          Symptoms
        </AppText>
      </View>

      {symptoms.map((item, index) => (
        <View
          key={index}
          style={styles.row}
        >
          <Ionicons
            name="ellipse"
            size={8}
            color="#43A047"
          />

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
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  text: {
    marginLeft: 10,
    flex: 1,
    fontSize: 15,
    color: "#424242",
  },
});