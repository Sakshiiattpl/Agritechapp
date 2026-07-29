import React from "react";

import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppContainer,
  AppHeader,
  AppLoader,
  AppText,
} from "@/components/ui";

import {
  FertilizerActionCard,
  FertilizerCard,
  FertilizerEmptyState,
  FertilizerHeroCard,
  FertilizerStatisticCard,
  RecommendationCard,
} from "../components";

import useFertilizerRecommendation from "../hooks/useFertilizerRecommendation";


export default function FertilizerRecommendationScreen() {

  const {
    loading,
    refreshing,
    refresh,

    recommendation,

    statistics,

    crops,

    advice,

    actions,

  } = useFertilizerRecommendation();



  if (loading) {
    return <AppLoader />;
  }



  if (!recommendation) {

    return (
      <AppContainer>

        <AppHeader
          title="Fertilizer Recommendation"
          onBack={() => router.back()}
        />


        <FertilizerEmptyState
          onRefresh={refresh}
        />

      </AppContainer>
    );
  }



  return (

    <AppContainer>

      <AppHeader
        title="Fertilizer Recommendation"
        onBack={() => router.back()}
      />



      <ScrollView

        showsVerticalScrollIndicator={false}

        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
          />
        }

      >


        <FertilizerHeroCard
          recommendation={recommendation}
        />



        <AppText style={styles.sectionTitle}>
          Fertilizer Statistics
        </AppText>



        <FlatList

          data={statistics}

          keyExtractor={(item) => item.id}

          numColumns={2}

          scrollEnabled={false}

          renderItem={({ item }) => (

            <FertilizerStatisticCard
              item={item}
            />

          )}

        />



        <AppText style={styles.sectionTitle}>
          Crop Fertilizer Guide
        </AppText>



        {crops.map((item) => (

          <FertilizerCard
  key={item.id}
  item={item}
  onPress={() => {
    router.push({
      pathname: "/(farmer)/fertilizerRecommendation/[id]",
      params: {
        id: item.id,
      },
    });
  }}
/>

        ))}




        <AppText style={styles.sectionTitle}>
          Smart Advice
        </AppText>



        {advice.map((item) => (

          <RecommendationCard
            key={item.id}
            item={item}
          />

        ))}




        <AppText style={styles.sectionTitle}>
          Quick Actions
        </AppText>



        {actions.map((item) => (

          <FertilizerActionCard
            key={item.id}
            action={item}
          />

        ))}



        <View style={styles.bottomSpace} />

      </ScrollView>


    </AppContainer>

  );
}



const styles = StyleSheet.create({

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 14,
  },


  bottomSpace: {
    height: 30,
  },

});