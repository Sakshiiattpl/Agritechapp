import React from "react";
import { StyleSheet } from "react-native";

import {
  AppButton,
  AppContainer,
  AppText,
} from "@/components/ui";

import {
  DiseaseHeroCard,
  SymptomList,
  TreatmentCard,
  PreventionCard,
} from "../components";

import usePestDisease from "../hooks/usePestDisease";

export default function DiseaseDetailScreen() {
  const { selectedDisease } = usePestDisease();

  if (!selectedDisease) return null;

  return (
    <AppContainer>

      <DiseaseHeroCard disease={selectedDisease} />

      <AppText style={styles.heading}>
        Symptoms
      </AppText>

      <SymptomList
        symptoms={selectedDisease.symptoms}
      />

      <AppText style={styles.heading}>
        Treatment
      </AppText>

      <TreatmentCard
    treatment={selectedDisease.treatment}
/>


      <AppText style={styles.heading}>
        Prevention
      </AppText>

      <PreventionCard
    prevention={selectedDisease.prevention}
/>

      <AppButton
        title="Scan Another Plant"
        onPress={() => {}}
      />

    </AppContainer>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 22,
    marginBottom: 12,
  },
});