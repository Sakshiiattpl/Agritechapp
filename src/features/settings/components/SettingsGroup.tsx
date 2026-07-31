import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import SettingsItemComponent from "./SettingsItem";
import SettingsSwitch from "./SettingsSwitch";

import type {
  SettingsGroup,
} from "../types";

interface Props {
  group: SettingsGroup;

  switchValues: Record<string, boolean>;

  onItemPress: (route?: string) => void;

  onSwitchChange: (
    id: string,
    value: boolean
  ) => void;
}

export default function SettingsGroupComponent({
  group,
  switchValues,
  onItemPress,
  onSwitchChange,
}: Props) {
  return (
    <View style={styles.container}>
      <AppText style={styles.title}>
        {group.title}
      </AppText>

      <AppCard style={styles.card}>
        {group.items.map((item, index) => (
          <View key={item.id}>
            {item.type === "navigation" ? (
              <SettingsItemComponent
                item={item}
                onPress={() =>
                  onItemPress(item.route)
                }
              />
            ) : (
              <SettingsSwitch
                item={item}
                value={
                  switchValues[item.id] ??
                  item.value ??
                  false
                }
                onValueChange={(value) =>
                  onSwitchChange(
                    item.id,
                    value
                  )
                }
              />
            )}

            {index <
              group.items.length - 1 && (
              <View
                style={styles.divider}
              />
            )}
          </View>
        ))}
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  card: {
    paddingVertical: 4,
  },

  divider: {
    height: 1,
    backgroundColor: "#ECECEC",
    marginLeft: 60,
  },
});