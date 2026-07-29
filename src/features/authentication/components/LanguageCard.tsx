import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";

interface Props {
  language: {
    id: string;
    name: string;
    nativeName: string;
    flag?: string;
  };

  selected: boolean;

  onPress: () => void;
}

export default function LanguageCard({ language, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, selected && styles.selected]}
    >
      <View style={styles.left}>
        <View style={[styles.flag, selected && styles.flagSelected]}>
          <AppText style={styles.flagText}>{language.flag}</AppText>
        </View>

        <View>
          <AppText style={styles.name}>{language.name}</AppText>
          <AppText style={styles.native}>{language.nativeName}</AppText>
        </View>
      </View>

      {/* Filled green circle with a check mark when selected, */}
      {/* matching the reference design instead of a plain radio dot. */}
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 72,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  selected: {
    borderColor: "#166534",
    borderWidth: 1.5,
    backgroundColor: "#F0FDF4",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  flag: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  flagSelected: {
    backgroundColor: "#DCFCE7",
  },

  flagText: {
    fontSize: 18,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  native: {
    color: "#6B7280",
    marginTop: 2,
    fontSize: 13,
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },

  radioSelected: {
    borderColor: "#166534",
    backgroundColor: "#166534",
  },
});