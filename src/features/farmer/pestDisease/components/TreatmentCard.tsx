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
  treatment: string[];
}

export default function TreatmentCard({
  treatment,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <Ionicons
          name="medkit"
          size={22}
          color="#1976D2"
        />

        <AppText style={styles.title}>
          Recommended Treatment
        </AppText>
      </View>

      {treatment.map((item, index) => (
        <View
          key={index}
          style={styles.row}
        >
          <View style={styles.check}>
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
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  check: {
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
    color: "#424242",
    lineHeight: 22,
  },
});