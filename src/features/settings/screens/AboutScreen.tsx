import React from "react";

import {
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import {
  AppCard,
  AppHeader,
  AppText,
} from "@/components/ui";

import useSettings from "../hooks/useSettings";

export default function AboutScreen() {
  const { about } = useSettings();

  if (!about) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader
          title="About App"
          showBackButton
        />
      </SafeAreaView>
    );
  }

  const openWebsite = () => {
    Linking.openURL(`https://${about.website}`);
  };

  const sendEmail = () => {
    Linking.openURL(`mailto:${about.email}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="About App"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard>
          <AppText style={styles.appName}>
            {about.appName}
          </AppText>

          <InfoRow
            label="Version"
            value={about.version}
          />

          <InfoRow
            label="Company"
            value={about.company}
          />

          <TouchableOpacity
            onPress={openWebsite}
          >
            <InfoRow
              label="Website"
              value={about.website}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={sendEmail}
          >
            <InfoRow
              label="Email"
              value={about.email}
            />
          </TouchableOpacity>
        </AppCard>

        <AppCard style={styles.footerCard}>
          <AppText style={styles.footer}>
            © 2026 ATTPL HOLDCO

            {"\n\n"}

            All rights reserved.
          </AppText>
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <AppText style={styles.label}>
        {label}
      </AppText>

      <AppText style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  appName: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#ECECEC",
  },

  label: {
    fontSize: 15,
    color: "#666",
  },

  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2E7D32",
  },

  footerCard: {
    marginTop: 20,
  },

  footer: {
    textAlign: "center",
    color: "#777",
    lineHeight: 22,
  },
});