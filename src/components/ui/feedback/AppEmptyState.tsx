import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import AppButton from "../AppButton";
import AppText from "../AppText";

interface Props {
  icon?: keyof typeof Ionicons.glyphMap;

  title: string;

  description?: string;

  buttonTitle?: string;

  onPress?: () => void;
}

export default function AppEmptyState({
  icon = "folder-open-outline",

  title,

  description,

  buttonTitle,

  onPress,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={70}
        color="#BDBDBD"
      />

      <AppText style={styles.title}>
        {title}
      </AppText>

      {!!description && (
        <AppText
          style={styles.description}
        >
          {description}
        </AppText>
      )}

      {!!buttonTitle && (
        <View style={styles.button}>
          <AppButton
            title={buttonTitle}
            onPress={onPress}
          />
        </View>
      )}
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,

      justifyContent: "center",

      alignItems: "center",

      paddingHorizontal: 30,

      paddingVertical: 50,
    },

    title: {
      marginTop: 18,

      fontSize: 22,

      fontWeight: "700",

      textAlign: "center",
    },

    description: {
      marginTop: 10,

      textAlign: "center",

      color: "#666",

      lineHeight: 22,
    },

    button: {
      marginTop: 25,

      width: 220,
    },
  });