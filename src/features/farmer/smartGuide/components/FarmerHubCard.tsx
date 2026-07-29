import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { AppIcon, AppText } from "@/components/ui";
import { SmartGuide } from "../types";

interface Props {
  item: SmartGuide;
  onPress: () => void;
}

export default function FarmerHubCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: item.color + "20" },
        ]}
      >
        <AppIcon
          name={item.icon}
          size={26}
          color={item.color}
        />
      </View>

      <AppText   size="lg"
  weight="semiBold">
        {item.title}
      </AppText>

      <AppText
          size="lg"
  weight="regular"
        color="secondary"
      >
        {item.description}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 18,
    margin: 8,
    elevation: 2,
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
});