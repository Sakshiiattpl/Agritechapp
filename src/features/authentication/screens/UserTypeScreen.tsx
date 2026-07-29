import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppButton, AppText } from "@/components/ui";

import useUserType from "../hooks/useUserType";

export default function UserTypeScreen() {
  const { userTypes, selected, setSelected, onContinue } = useUserType();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText style={styles.title}>Select User Type</AppText>

        <AppText style={styles.subtitle}>
          Choose the option that best describes you.
        </AppText>

        {userTypes.map((item) => {
          const isSelected = selected === item.id;

          return (
            <Pressable
              key={item.id}
              style={[styles.card, isSelected && styles.selectedCard]}
              onPress={() => setSelected(item.id)}
            >
              <View style={styles.left}>
                <View style={[styles.iconBadge, isSelected && styles.iconBadgeActive]}>
                  <Ionicons
                    name={item.icon}
                    size={18}
                    color={isSelected ? "#166534" : "#6B7280"}
                  />
                </View>

                <View style={styles.textCol}>
                  <AppText style={styles.cardText}>{item.label}</AppText>
                  <AppText style={styles.cardDescription}>
                    {item.description}
                  </AppText>
                </View>
              </View>

              {/* Filled check circle on selection, matching every other
                  selection card in this app (LanguageCard etc), instead
                  of a plain filled dot. */}
              <View style={[styles.radio, isSelected && styles.radioActive]}>
                {isSelected && (
                  <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                )}
              </View>
            </Pressable>
          );
        })}

        {/* This button previously had no onPress — Continue did nothing. */}
        <AppButton title="Continue" style={styles.button} onPress={onContinue} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 24 },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 24,
    color: "#6B7280",
    fontSize: 16,
  },

  card: {
    minHeight: 72,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    marginBottom: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  selectedCard: {
    borderColor: "#166534",
    backgroundColor: "#F0FDF4",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 1,
  },

  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  iconBadgeActive: {
    backgroundColor: "#DCFCE7",
  },

  textCol: {
    flexShrink: 1,
  },

  cardText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  cardDescription: {
    marginTop: 2,
    fontSize: 13,
    color: "#6B7280",
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },

  radioActive: {
    borderColor: "#166534",
    backgroundColor: "#166534",
  },

  button: {
    marginTop: 24,
    height: 56,
    borderRadius: 16,
  },
});