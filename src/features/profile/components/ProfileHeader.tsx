import React from "react";

import {
  Image,
  StyleSheet,
  View,
} from "react-native";

import {
  AppCard,
  AppButton,
  AppText,
} from "@/components/ui";

import { Colors } from "@/theme";

import type {
  FarmerProfile,
} from "../types";

interface Props {
  profile: FarmerProfile;
  onEdit?: () => void;
}

export default function ProfileHeader({
  profile,
  onEdit,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <Image
          source={{
            uri:
              profile.profileImage ||
              "https://i.pravatar.cc/200",
          }}
          style={styles.avatar}
        />

        <View style={styles.info}>
          <AppText style={styles.name}>
            {profile.name}
          </AppText>

          <AppText>
            {profile.mobile}
          </AppText>

          <AppText>
            {profile.email}
          </AppText>

          <AppText>
            {profile.village}, {profile.district}
          </AppText>
        </View>
      </View>

      <View style={styles.button}>
        <AppButton
          title="Edit Profile"
          onPress={onEdit}
        />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#EEE",
  },

  info: {
    flex: 1,
    marginLeft: 16,
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 6,
  },

  button: {
    marginTop: 20,
  },
});