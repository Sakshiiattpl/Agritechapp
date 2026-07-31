import React, { useState } from "react";

import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
} from "@/components/ui";

import useProfile from "../hooks/useProfile";

export default function EditProfileScreen() {
  const {
    profile,
  } = useProfile();

  const [name, setName] = useState(
    profile?.name ?? ""
  );

  const [mobile, setMobile] = useState(
    profile?.mobile ?? ""
  );

  const [email, setEmail] = useState(
    profile?.email ?? ""
  );

  const [village, setVillage] = useState(
    profile?.village ?? ""
  );

  const [district, setDistrict] = useState(
    profile?.district ?? ""
  );

  const [state, setState] = useState(
    profile?.state ?? ""
  );

  const saveProfile = () => {
    Alert.alert(
      "Success",
      "Profile updated successfully.",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Edit Profile"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard>
          <AppInput
            label="Full Name"
            value={name}
            onChangeText={setName}
          />

          <AppInput
            label="Mobile Number"
            keyboardType="phone-pad"
            value={mobile}
            onChangeText={setMobile}
          />

          <AppInput
            label="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <AppInput
            label="Village"
            value={village}
            onChangeText={setVillage}
          />

          <AppInput
            label="District"
            value={district}
            onChangeText={setDistrict}
          />

          <AppInput
            label="State"
            value={state}
            onChangeText={setState}
          />

          <AppButton
            title="Save Changes"
            onPress={saveProfile}
          />
        </AppCard>
      </ScrollView>
    </SafeAreaView>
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
});