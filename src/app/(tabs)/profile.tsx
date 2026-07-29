import React from "react";

import {
  View,
  StyleSheet,
} from "react-native";

import { AppText } from "@/components/ui";

export default function Profile() {
  return (
    <View style={styles.container}>
      <AppText>
        Profile Module
      </AppText>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,

      justifyContent:
        "center",

      alignItems: "center",
    },
  });