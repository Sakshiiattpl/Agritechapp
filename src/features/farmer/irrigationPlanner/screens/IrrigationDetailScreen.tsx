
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
  HistoryCard,
  RecommendationCard,
  WaterLevelCard,
} from "../components";

import {
  useLocalSearchParams,
} from "expo-router";

import useIrrigationPlanner from "../hooks/useIrrigationPlanner";

export default function IrrigationDetailScreen() {
const {
  id,
} = useLocalSearchParams<{
  id: string;
}>();

    
  const {
    plan,
    waterLevels,
    recommendations,
    history,
  } = useIrrigationPlanner();


  if (!plan) {
    return (
      <AppContainer>
        <AppHeader
          title="Irrigation Details"
          onBack={() => router.back()}
        />

        <View style={styles.emptyContainer}>
          <AppText style={styles.emptyTitle}>
            No Irrigation Plan Found
          </AppText>

          <AppText style={styles.emptySubtitle}>
            Please select an irrigation plan to
            view complete details.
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
        title="Irrigation Details"
        onBack={() => router.back()}
      />


      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.summaryCard}>

          <AppText style={styles.fieldName}>
            {plan.fieldName}
          </AppText>


          <AppText style={styles.crop}>
            {plan.crop}
          </AppText>


          <AppText style={styles.type}>
            {plan.irrigationType}
          </AppText>


          <View style={styles.infoBox}>

            <AppText style={styles.label}>
              Next Irrigation
            </AppText>

            <AppText style={styles.value}>
              {plan.nextIrrigationDate}
            </AppText>

            <AppText style={styles.value}>
              {plan.nextIrrigationTime}
            </AppText>

          </View>


          <AppText style={styles.water}>
            Water Required: {plan.waterRequired}
          </AppText>


          <AppText style={styles.status}>
            Status: {plan.status}
          </AppText>

        </View>



        <AppText style={styles.sectionTitle}>
          Water Monitoring
        </AppText>


        {waterLevels.map((item) => (
          <WaterLevelCard
            key={item.id}
            item={item}
          />
        ))}



        <AppText style={styles.sectionTitle}>
          Recommendations
        </AppText>


        {recommendations.map((item) => (
          <RecommendationCard
            key={item.id}
            item={item}
          />
        ))}



        <AppText style={styles.sectionTitle}>
          Irrigation History
        </AppText>


        {history.map((item) => (
          <HistoryCard
            key={item.id}
            item={item}
          />
        ))}



        <View style={styles.bottomSpace} />

      </ScrollView>

    </AppContainer>
  );
}


const styles = StyleSheet.create({

  summaryCard: {
    backgroundColor: "#E3F2FD",
    padding: 24,
    borderRadius: 22,
    alignItems: "center",
    marginBottom: 20,
  },


  fieldName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },


  crop: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "700",
    color: "#444",
  },


  type: {
    marginTop: 6,
    fontSize: 15,
    color: "#666",
  },


  infoBox: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginTop: 18,
  },


  label: {
    fontSize: 13,
    color: "#777",
    fontWeight: "600",
  },


  value: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },


  water: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "700",
    color: "#1E88E5",
  },


  status: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "700",
    color: "#2E7D32",
  },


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