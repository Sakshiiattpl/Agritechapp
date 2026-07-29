import React from "react";

import {
  StyleSheet,
} from "react-native";

import {
  AppButton,
  AppContainer,
  AppText,
} from "@/components/ui";

import {
  ScanHeroCard,
  ScanOptionCard,
  ImagePreview,
  ScanResultCard,
  DiseaseActionCard,
} from "../components";

import useDiseaseScan from "../hooks/useDiseaseScan";

export default function DiseaseScanScreen() {
  const {
    image,
    loading,
    result,
    pickImage,
captureImage,    
analyze,
  } = useDiseaseScan();

  return (
    <AppContainer>

      <AppText style={styles.title}>
        AI Disease Detection
      </AppText>

      <ScanHeroCard />

      <ScanOptionCard
        title="Take Photo"
        icon="camera"
        onPress={captureImage}
      />

      <ScanOptionCard
        title="Choose From Gallery"
        icon="images"
        onPress={pickImage}
      />

      {image && (
        <ImagePreview image={image} />
      )}

      <AppButton
        title="Analyze Disease"
        loading={loading}
        onPress={analyze}
        style={styles.button}
      />

      {result && (
        <>
          <ScanResultCard result={result} />

          <DiseaseActionCard result={result} />
        </>
      )}

    </AppContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 20,
  },

  button: {
    marginVertical: 20,
  },
});