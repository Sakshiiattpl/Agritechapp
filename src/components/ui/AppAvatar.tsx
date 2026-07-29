import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

import { Colors, Radius } from "@/theme";

interface Props {
  source?: string;

  name?: string;

  size?: number;

  onPress?: () => void;

  style?: ViewStyle;
}

export default function AppAvatar({
  source,
  name = "",
  size = 48,
  onPress,
  style,
}: Props) {
  const initials = name
    .split(" ")
    .map((x) => x[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      onPress={onPress}
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        style,
      ]}
    >
      {source ? (
        <Image
          source={{ uri: source }}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
          }}
        />
      ) : (
        <Text style={styles.initial}>{initials}</Text>
      )}
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  initial: {
    color: Colors.white,
    fontWeight: "700",
    fontSize: 18,
  },
});