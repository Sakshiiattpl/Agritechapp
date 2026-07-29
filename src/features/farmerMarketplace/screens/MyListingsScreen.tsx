import React from "react";

import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import {
  AppButton,
  AppEmptyState,
  AppFAB,
  AppRefreshContainer,
  AppSectionHeader,
} from "@/components/ui";

import {
  ListingCard,
} from "../components";

import useMarketplace from "../hooks/useMarketplace";

import type {
  Listing,
} from "../types";

export default function MyListingsScreen() {
  const {
    refreshing,
    refresh,
    listings,
  } = useMarketplace();

  const editListing = (
    item: Listing
  ) => {
    router.push({
      pathname:
        "/(farmer)/marketplace/sell-crop",
      params: {
        id: item.id,
      },
    });
  };

  const deleteListing = (
    item: Listing
  ) => {
    Alert.alert(
      "Delete Listing",
      `Delete ${item.crop} listing?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            console.log(
              "Delete",
              item.id
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={
          styles.content
        }
      >
        <AppSectionHeader
          title="My Crop Listings"
          subtitle="Manage your published crops"
        />

        {listings.length === 0 ? (
          <AppEmptyState
            title="No Listings"
            description="Create your first crop listing."
            icon="leaf-outline"
          />
        ) : (
          <FlatList
            scrollEnabled={false}
            data={listings}
            keyExtractor={(item) =>
              item.id
            }
            renderItem={({ item }) => (
              <View
                style={
                  styles.listItem
                }
              >
                <ListingCard
                  item={item}
                />

                <View
                  style={
                    styles.actions
                  }
                >
                  <AppButton
                    title="Edit"
                    variant="outline"
                    style={
                      styles.button
                    }
                    onPress={() =>
                      editListing(
                        item
                      )
                    }
                  />

                  <AppButton
                    title="Delete"
                    variant="danger"
                    style={
                      styles.button
                    }
                    onPress={() =>
                      deleteListing(
                        item
                      )
                    }
                  />
                </View>
              </View>
            )}
          />
        )}
      </AppRefreshContainer>

      <AppFAB
        icon={
          <Ionicons
            name="add"
            size={26}
            color="#FFF"
          />
        }
        onPress={() =>
          router.push(
            "/(farmer)/marketplace/sell-crop"
          )
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      "#F7F8FA",
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  listItem: {
    marginBottom: 18,
  },

  actions: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },

  button: {
    flex: 1,
  },
});