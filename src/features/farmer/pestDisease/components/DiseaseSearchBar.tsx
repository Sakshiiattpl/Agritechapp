import React from "react";

import {
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

interface Props {
  value: string;

  onChangeText: (text: string) => void;

  placeholder?: string;
}

export default function DiseaseSearchBar({
  value,
  onChangeText,
  placeholder = "Search disease...",
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={20}
        color="#9E9E9E"
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9E9E9E"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,

    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#FFFFFF",

    borderRadius: 14,

    paddingHorizontal: 16,

    marginBottom: 18,

    borderWidth: 1,

    borderColor: "#E5E7EB",
  },

  input: {
    flex: 1,

    marginLeft: 10,

    fontSize: 16,

    color: "#1A1A1A",
  },
});