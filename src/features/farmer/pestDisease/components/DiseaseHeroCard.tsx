import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  AppBadge,
  AppCard,
  AppText,
} from "@/components/ui";

export default function DiseaseHeroCard({
  disease,
}: any) {
  return (
    <AppCard style={styles.card}>

      <AppText style={styles.title}>
        {disease.name}
      </AppText>

      <AppText style={styles.crop}>
        Crop : {disease.crop}
      </AppText>

      <View style={styles.row}>
        <AppBadge
          label={disease.severity}
         
        />
      </View>

    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding:20,
    borderRadius:20,
  },

  title:{
    fontSize:24,
    fontWeight:"800",
  },

  crop:{
    marginTop:8,
    color:"#666",
  },

  row:{
    marginTop:16,
  },
});