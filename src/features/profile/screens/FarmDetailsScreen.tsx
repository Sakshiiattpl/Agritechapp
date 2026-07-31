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

export default function FarmDetailsScreen() {
  const {
    farm,
    profile,
  } = useProfile();

  const [crop, setCrop] = useState(
    farm?.crop ?? ""
  );

  const [area, setArea] = useState(
    farm?.area ?? ""
  );

  const [season, setSeason] = useState(
    farm?.season ?? ""
  );

  const [irrigation, setIrrigation] = useState(
    farm?.irrigation ?? ""
  );

  const [farmingType, setFarmingType] = useState(
    profile?.farmingType ?? ""
  );

  const [experience, setExperience] = useState(
    profile?.experience ?? ""
  );

  const saveFarm = () => {
    Alert.alert(
      "Success",
      "Farm details updated successfully.",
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
        title="Farm Details"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard>
          <AppInput
            label="Primary Crop"
            value={crop}
            onChangeText={setCrop}
          />

          <AppInput
            label="Farm Area"
            value={area}
            onChangeText={setArea}
            placeholder="e.g. 12 Acres"
          />

          <AppInput
            label="Season"
            value={season}
            onChangeText={setSeason}
            placeholder="Rabi / Kharif / Zaid"
          />

          <AppInput
            label="Irrigation"
            value={irrigation}
            onChangeText={setIrrigation}
            placeholder="Drip Irrigation"
          />

          <AppInput
            label="Farming Type"
            value={farmingType}
            onChangeText={setFarmingType}
            placeholder="Organic Farming"
          />

          <AppInput
            label="Experience"
            value={experience}
            onChangeText={setExperience}
            placeholder="10 Years"
          />

          <AppButton
            title="Save Farm Details"
            onPress={saveFarm}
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