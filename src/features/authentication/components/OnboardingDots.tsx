import React from "react";
import { View, StyleSheet } from "react-native";

export default function OnboardingDots({
  total,
  active,
}: {
  total: number;
  active: number;
}) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            active === index && styles.active,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 4,
  },

  active: {
    width: 24,
    backgroundColor: "#166534",
  },
});