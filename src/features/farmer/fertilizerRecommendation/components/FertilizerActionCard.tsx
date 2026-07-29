import React from "react";

import {
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppCard,
  AppText,
} from "@/components/ui";

import type {
  FertilizerAction,
} from "../types";


interface Props {
  action: FertilizerAction;
  onPress?: () => void;
}


export default function FertilizerActionCard({
  action,
  onPress,
}: Props) {

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
    >

      <AppCard style={styles.card}>

        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: `${action.color}20`,
            },
          ]}
        >

          <Ionicons
            name={action.icon}
            size={26}
            color={action.color}
          />

        </View>


        <View style={styles.content}>

          <AppText style={styles.title}>
            {action.title}
          </AppText>


          <AppText style={styles.subtitle}>
            Manage fertilizer activity
          </AppText>

        </View>


        <Ionicons
          name="chevron-forward"
          size={22}
          color="#999"
        />

      </AppCard>

    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({

  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },


  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },


  content: {
    flex: 1,
  },


  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },


  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#777",
  },

});