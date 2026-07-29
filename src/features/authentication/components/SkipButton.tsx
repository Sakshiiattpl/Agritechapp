import React from "react";

import { TouchableOpacity, StyleSheet } from "react-native";

import { AppText } from "@/components/ui";

interface Props {
  onPress: () => void;
}

export default function SkipButton({ onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.button}
      // 44x44 is the minimum comfortable tap target — 10px padding
      // alone left this button smaller than that.
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <AppText style={styles.text}>Skip</AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },

  text: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 16,
  },
});