import React, { useMemo, useState } from "react";

import {
  FlatList,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { useRouter } from "expo-router";

import {
    AppRefreshContainer,
  AppText,
} from "@/components/ui";

import {
  AIRecommendationCard,
  CropAdvisoryCard,
  CropCategoryChip,
  CropSearchBar,
} from "../components";

import useCropAdvisory from "../hooks/useCropAdvisory";

import type {
  CropAdvisory,
  CropCategory,
} from "../types";

export default function CropAdvisoryScreen() {
  const router = useRouter();

  const {
    categories,
    crops,
    recommendation,
    loading,
    refresh,
  } = useCropAdvisory();

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const filteredCrops = useMemo(() => {
    return crops.filter((crop) => {
      const matchSearch =
        crop.crop
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchCategory =
        selectedCategory === "All" ||
        crop.crop === selectedCategory;

      return matchSearch && matchCategory;
    });
  }, [search, selectedCategory, crops]);

  return (
     <AppRefreshContainer
        refreshing={loading}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
    >
      <AppText style={styles.title}>
        Crop Advisory
      </AppText>

      <CropSearchBar
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        <CropCategoryChip
          title="All"
          selected={selectedCategory === "All"}
          onPress={() =>
            setSelectedCategory("All")
          }
        />

        {categories.map(
          (item: CropCategory) => (
            <CropCategoryChip
              key={item.id}
              title={item.title}
              selected={
                selectedCategory ===
                item.title
              }
              onPress={() =>
                setSelectedCategory(
                  item.title
                )
              }
            />
          )
        )}
      </ScrollView>

      <FlatList
        data={filteredCrops}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({
          item,
        }: {
          item: CropAdvisory;
        }) => (
          <CropAdvisoryCard
            item={item}
            onPress={() =>
              router.push(
                "/smart-guide/crop-detail"
              )
            }
          />
        )}
      />

      <AIRecommendationCard
        item={recommendation}
      />
      </AppRefreshContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
  },
content: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 20,
  },
  categories: {
    paddingBottom: 20,
  },
});