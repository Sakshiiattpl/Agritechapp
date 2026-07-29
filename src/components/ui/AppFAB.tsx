import React from "react";
import {
  Pressable,
  StyleSheet,
} from "react-native";

interface Props {
  icon: React.ReactNode;
  onPress: () => void;
}

export default function AppFAB({
  icon,
  onPress,
}: Props) {
  return (
    <Pressable
      style={styles.fab}
      onPress={onPress}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,

    width: 60,
    height: 60,

    borderRadius: 30,

    backgroundColor: "#2E7D32",

    justifyContent: "center",
    alignItems: "center",

    elevation: 6,
  },
});