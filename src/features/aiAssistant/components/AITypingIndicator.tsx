import React from "react";

import {
  ActivityIndicator,
  StyleSheet,
  View,
} from "react-native";

export default function AITypingIndicator() {
  return (
    <View style={styles.container}>
      <ActivityIndicator
        color="#2E7D32"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",

    backgroundColor: "#F5F5F5",

    borderRadius: 18,

    padding: 16,

    marginVertical: 10,
  },
});