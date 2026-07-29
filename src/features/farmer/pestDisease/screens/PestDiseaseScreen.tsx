import React from "react";

import {
  ScrollView,
  StyleSheet,
} from "react-native";

import {
  useRouter,
} from "expo-router";

import {
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  DiseaseCard,
  DiseaseCategoryChip,
  DiseaseSearchBar,
  ScanCropCard,
} from "../components";

import usePestDisease from "../hooks/usePestDisease";

export default function PestDiseaseScreen() {
  const router = useRouter();

  const {
    search,
    setSearch,
    categories,
    selectedCategory,
    setSelectedCategory,
    diseases,
    refresh,
    refreshing,
  } = usePestDisease();

  return (
    <AppRefreshContainer
    refreshing={refreshing}
    onRefresh={refresh}
    contentContainerStyle={styles.content}
>
      <AppText style={styles.title}>
        Pest & Disease
      </AppText>

      <AppText style={styles.subtitle}>
        Identify crop diseases and get
        treatment recommendations
      </AppText>

      <DiseaseSearchBar
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryContainer}
      >
        {categories.map((item) => (
          <DiseaseCategoryChip
            key={item.id}
            item={item}
            selected={
              selectedCategory === item.id
            }
            onPress={() =>
              setSelectedCategory(item.id)
            }
          />
        ))}
      </ScrollView>

      {diseases.map((item) => (
        <DiseaseCard
          key={item.id}
          item={item}
          onPress={() =>
            router.push(
              "/(farmer)/smart-guide/disease-detail"
            )
          }
        />
      ))}

      <ScanCropCard
        onCamera={() =>
          router.push(
            "/(farmer)/smart-guide/scan-disease"
          )
        }
        onGallery={() =>
          router.push(
            "/(farmer)/smart-guide/scan-disease"
          )
        }
      />
    </AppRefreshContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 6,
  },
   content: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },


  subtitle: {
    color: "#666",
    marginBottom: 20,
    lineHeight: 22,
  },

  categoryContainer: {
    paddingBottom: 10,
    paddingRight: 20,
  },
});