import React from "react";

import {
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  AppButton,
  AppContainer,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  FertilizerDetailCard,
  RecommendationCard,
  FertilizerActionCard,
} from "../components";

import useFertilizerRecommendation from "../hooks/useFertilizerRecommendation";


export default function FertilizerDetailScreen() {

  const {
    recommendation,
    advice,
    actions,
  } = useFertilizerRecommendation();



  if (!recommendation) {

    return (
      <AppContainer>

        <AppHeader
          title="Fertilizer Details"
          onBack={() => router.back()}
        />


        <View style={styles.emptyContainer}>

          <AppText style={styles.emptyTitle}>
            No Fertilizer Found
          </AppText>


          <AppText style={styles.emptySubtitle}>
            Please select a fertilizer recommendation
            to view complete details.
          </AppText>


          <AppButton
            title="Go Back"
            onPress={() => router.back()}
            style={styles.button}
          />

        </View>

      </AppContainer>
    );
  }



  return (

    <AppContainer>


      <AppHeader
        title="Fertilizer Details"
        onBack={() => router.back()}
      />



      <ScrollView

        showsVerticalScrollIndicator={false}

      >


        <FertilizerDetailCard
          recommendation={recommendation}
        />



        <AppText style={styles.sectionTitle}>
          Farming Advice
        </AppText>



        {advice.map((item) => (

          <RecommendationCard
            key={item.id}
            item={item}
          />

        ))}



        <AppText style={styles.sectionTitle}>
          Actions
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


  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },


  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },


  emptySubtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },


  button: {
    minWidth: 180,
  },


  bottomSpace: {
    height: 30,
  },

});