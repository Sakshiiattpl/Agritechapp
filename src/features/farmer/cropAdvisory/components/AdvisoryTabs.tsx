import React from "react";

import { Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui";
import type { AdvisoryTab } from "../types";

const TABS: AdvisoryTab[] = ["Overview", "Guide", "Problems"];

interface Props {
  activeTab: AdvisoryTab;
  onChange: (tab: AdvisoryTab) => void;
}

export default function AdvisoryTabs({ activeTab, onChange }: Props) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const active = tab === activeTab;

        return (
          <Pressable
            key={tab}
            style={[styles.tab, active && styles.tabActive]}
            onPress={() => onChange(tab)}
          >
            <AppText style={[styles.tabText, active && styles.tabTextActive]}>
              {tab}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F1F1F1",
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "#2E7D32",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  tabTextActive: {
    color: "#FFF",
  },
});
