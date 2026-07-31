import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppBadge,
  AppButton,
  AppCard,
  AppHeader,
  AppText,
} from "@/components/ui";

import {
  EXPERTS,
} from "../data/expert.data";

export default function ExpertDetailScreen() {
  const { id } = useLocalSearchParams();

  const expert = EXPERTS.find(
    (item) => item.id === id
  );

  if (!expert) {
    return (
      <SafeAreaView style={styles.container}>
        <AppHeader
          title="Expert"
          showBackButton
        />

        <View style={styles.empty}>
          <AppText>
            Expert not found.
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title="Expert Profile"
        showBackButton
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={70}
              color="#2E7D32"
            />
          </View>

          <AppText style={styles.name}>
            {expert.name}
          </AppText>

          <AppText style={styles.specialization}>
            {expert.specialization}
          </AppText>

          <AppBadge
            label={
              expert.available
                ? "Available Now"
                : "Offline"
            }
            variant={
              expert.available
                ? "success"
                : "gray"
            }
          />

          <View style={styles.ratingRow}>
            <Ionicons
              name="star"
              size={18}
              color="#F9A825"
            />

            <AppText style={styles.rating}>
              {expert.rating}
            </AppText>

            <AppText style={styles.consultations}>
              ({expert.consultations} Consultations)
            </AppText>
          </View>
        </AppCard>

        <AppCard style={styles.infoCard}>
          <AppText style={styles.sectionTitle}>
            Qualification
          </AppText>

          <AppText>
            {expert.qualification}
          </AppText>

          <AppText style={styles.sectionTitle}>
            Experience
          </AppText>

          <AppText>
            {expert.experience} Years
          </AppText>

          <AppText style={styles.sectionTitle}>
            Location
          </AppText>

          <AppText>
            {expert.location}
          </AppText>

          <AppText style={styles.sectionTitle}>
            Languages
          </AppText>

          <AppText>
            {expert.languages.join(", ")}
          </AppText>

          <AppText style={styles.sectionTitle}>
            Consultation Fee
          </AppText>

          <AppText style={styles.fee}>
            ₹{expert.consultationFee}
          </AppText>
        </AppCard>

        <AppCard>
          <AppText style={styles.sectionTitle}>
            Consultation Options
          </AppText>

          <View style={styles.actions}>
            <View style={styles.action}>
              <Ionicons
                name="videocam"
                size={28}
                color="#1976D2"
              />

              <AppText>Video</AppText>
            </View>

            <View style={styles.action}>
              <Ionicons
                name="call"
                size={28}
                color="#43A047"
              />

              <AppText>Voice</AppText>
            </View>

            <View style={styles.action}>
              <Ionicons
                name="chatbubble"
                size={28}
                color="#FB8C00"
              />

              <AppText>Chat</AppText>
            </View>
          </View>
        </AppCard>

        <View style={styles.button}>
          <AppButton
            title="Book Appointment"
            onPress={() =>
              router.push({
                pathname:
                  "/(farmer)/expert-consultation/book-appointment",
                params: {
                  id: expert.id,
                },
              })
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  profileCard: {
    alignItems: "center",
    marginBottom: 16,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#F1F8E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
  },

  specialization: {
    marginTop: 6,
    marginBottom: 12,
    color: "#666",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },

  rating: {
    marginLeft: 6,
    fontWeight: "700",
  },

  consultations: {
    marginLeft: 8,
    color: "#777",
  },

  infoCard: {
    marginBottom: 16,
  },

  sectionTitle: {
    marginTop: 14,
    marginBottom: 6,
    fontSize: 16,
    fontWeight: "700",
  },

  fee: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 18,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 18,
  },

  action: {
    alignItems: "center",
    gap: 8,
  },

  button: {
    marginTop: 24,
  },
});