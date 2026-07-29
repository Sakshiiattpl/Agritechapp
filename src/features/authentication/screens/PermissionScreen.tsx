import React from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";

import { AppButton, AppText} from "@/components/ui";
import {PermissionCard } from "../components"

import  usePermissions  from "../hooks/usePermissions";

export default function PermissionsScreen() {
  const {
    permissions,
    loading,
    error,
    grantedCount,
    totalCount,
    allRequiredGranted,
    requestPermission,
    requestAllPermissions,
    continueToDashboard,
  } = usePermissions();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppText style={styles.title}>App Permissions</AppText>

        <AppText style={styles.subtitle}>
          Enable these to get the best experience — required ones must be
          allowed to continue.
        </AppText>

        <AppText style={styles.counter}>
          {grantedCount}/{totalCount} granted
        </AppText>

        {!!error && <AppText style={styles.error}>{error}</AppText>}

        {permissions.map((item) => (
          <PermissionCard
            key={item.key}
            title={item.title}
            description={item.description}
            icon={item.icon}
            selected={item.granted}
            onPress={() => requestPermission(item.key)}
          />
        ))}

        <AppButton
          title="Allow All"
          loading={loading}
          onPress={requestAllPermissions}
          style={styles.allowAllButton}
        />

        <AppButton
          title="Continue"
          disabled={!allRequiredGranted}
          onPress={continueToDashboard}
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    lineHeight: 21,
    marginBottom: 12,
  },

  counter: {
    fontSize: 14,
    fontWeight: "600",
    color: "#16A34A",
    marginBottom: 20,
  },

  error: {
    color: "#DC2626",
    fontSize: 14,
    marginBottom: 16,
  },

  allowAllButton: {
    marginTop: 12,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#111827",
  },

  button: {
    marginTop: 12,
    height: 56,
    borderRadius: 16,
  },
});