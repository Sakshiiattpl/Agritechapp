import React from "react";
import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppIcon,
  AppText,
} from "@/components/ui";

import { QuickAction } from "../types";

interface Props {
  item: QuickAction;
  onPress?: () => void;
}

export default function QuickActionCard({
  item,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: item.color },
          ]}
        >
          <AppIcon
            name={item.icon}
            size={26}
            color="#FFF"
          />
        </View>

        <AppText
          weight="bold"
          align="center"
        >
          {item.title}
        </AppText>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    paddingVertical: 20,
    borderRadius: 18,
  },

  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
});