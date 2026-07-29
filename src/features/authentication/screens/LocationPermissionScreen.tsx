import React from "react";
import { SafeAreaView, StyleSheet, View, Image, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppButton, AppText } from "@/components/ui";

import useLocationPermission from "../hooks/useLocationPermission";

export default function LocationPermissionScreen() {
  const { options, selected, setSelected, loading, onConfirm } =
    useLocationPermission();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require("../../../assets/images/auth/map.png")}
          style={styles.image}
          resizeMode="contain"
        />

        <AppText style={styles.title}>Allow Location Access</AppText>

        <AppText style={styles.subtitle}>
          We need your location to show relevant information
        </AppText>

        <View style={styles.options}>
          {options.map((item) => {
            const isSelected = selected === item.id;

            return (
              <Pressable
                key={item.id}
                style={[styles.option, isSelected && styles.optionActive]}
                onPress={() => setSelected(item.id)}
              >
                <AppText style={styles.optionText}>{item.title}</AppText>

                {/* Filled check circle on selection, matching every other
                    selection card in this app instead of a plain dot. */}
                <View style={[styles.radio, isSelected && styles.radioActive]}>
                  {isSelected && (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Previously onPress={() => {}} — Continue/Confirm did nothing. */}
        <AppButton
          title="Confirm"
          loading={loading}
          style={styles.button}
          onPress={onConfirm}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flex: 1,
    padding: 24,
  },

  image: {
    width: "100%",
    height: 250,
    marginTop: 10,
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 14,
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },

  options: {
    marginTop: 10,
  },

  option: {
    height: 64,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 18,
    marginBottom: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  optionActive: {
    borderColor: "#16A34A",
    backgroundColor: "#F0FDF4",
  },

  optionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
  },

  radioActive: {
    borderColor: "#16A34A",
    backgroundColor: "#16A34A",
  },

  button: {
    marginTop: "auto",
    height: 56,
    borderRadius: 16,
  },
});