import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View, Image, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppButton, AppText } from "@/components/ui";

import useCompleteProfile from "../hooks/useCompleteProfile";

export default function CompleteProfileScreen() {
  const { items, loading, onEditItem, onComplete } = useCompleteProfile();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.avatarWrap}>
          <Image
            source={require("../../../assets/images/auth/profile.png")}
            style={styles.avatar}
          />

          <Pressable style={styles.editBadge}>
            <Ionicons name="camera" size={16} color="#FFFFFF" />
          </Pressable>
        </View>

        <AppText style={styles.title}>Let's Set Up Your Profile</AppText>

        <AppText style={styles.subtitle}>
          Complete your profile to get personalized experience
        </AppText>

        <View style={styles.list}>
          {items.map((item) => (
            <Pressable
              key={item.id}
              style={styles.row}
              onPress={() => onEditItem(item.route)}
            >
              <View style={styles.rowLeft}>
                <View style={styles.checkCircle}>
                  <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                </View>

                <AppText style={styles.rowLabel}>{item.label}</AppText>
              </View>

              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </Pressable>
          ))}
        </View>

        <AppButton
          title="Complete"
          loading={loading}
          onPress={onComplete}
          style={styles.button}
        />

        <AppText style={styles.footerCaption}>
          You can update later in settings
        </AppText>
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
    alignItems: "center",
  },

  avatarWrap: {
    marginTop: 20,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#F3F4F6",
  },

  editBadge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#16A34A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  title: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    textAlign: "center",
    paddingHorizontal: 16,
  },

  list: {
    width: "100%",
    marginTop: 28,
  },

  row: {
    height: 60,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    marginBottom: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#16A34A",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  rowLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },

  button: {
    width: "100%",
    marginTop: 24,
    height: 56,
    borderRadius: 16,
  },

  footerCaption: {
    marginTop: 14,
    fontSize: 13,
    color: "#9CA3AF",
  },
});