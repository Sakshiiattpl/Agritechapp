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
  onChangeText: (value: string) => void;
  placeholder?: string;
}

export default function MarketplaceSearchBar({
  value,
  onChangeText,
  placeholder = "Search crops, farmers, buyers...",
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={20}
        color="#8A8A8A"
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9E9E9E"
        style={styles.input}
        returnKeyType="search"
      />

      {value.length > 0 && (
        <Ionicons
          name="close-circle"
          size={20}
          color="#9E9E9E"
          onPress={() => onChangeText("")}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: "#ECECEC",
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#222",
    marginLeft: 10,
    paddingVertical: 12,
  },
});