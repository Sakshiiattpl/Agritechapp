import React from "react";

import {
  StyleSheet,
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
  FertilizerAdvice,
} from "../types";


interface Props {
  item: FertilizerAdvice;
}


export default function RecommendationCard({
  item,
}: Props) {

  const priorityColor =
    item.priority === "High"
      ? "#E53935"
      : item.priority === "Medium"
      ? "#FB8C00"
      : "#43A047";


  return (
    <AppCard style={styles.card}>

      <View style={styles.header}>

        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: `${priorityColor}20`,
            },
          ]}
        >

          <Ionicons
            name={item.icon}
            size={24}
            color={priorityColor}
          />

        </View>


        <View style={styles.content}>

          <AppText style={styles.title}>
            {item.title}
          </AppText>


          <View
            style={[
              styles.badge,
              {
                backgroundColor: `${priorityColor}20`,
              },
            ]}
          >

            <AppText
              style={[
                styles.badgeText,
                {
                  color: priorityColor,
                },
              ]}
            >
              {item.priority}
            </AppText>

          </View>

        </View>

      </View>


      <AppText style={styles.description}>
        {item.description}
      </AppText>

    </AppCard>
  );
}


const styles = StyleSheet.create({

  card: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },


  header: {
    flexDirection: "row",
    alignItems: "flex-start",
  },


  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },


  content: {
    flex: 1,
  },


  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },


  badge: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },


  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },


  description: {
    marginTop: 14,
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },

});