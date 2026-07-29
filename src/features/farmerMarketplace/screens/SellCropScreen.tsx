import React, { useState } from "react";

import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
} from "@/components/ui";

export default function SellCropScreen() {
  const [crop, setCrop] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("Kg");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] =
    useState("");

  const [image, setImage] = useState<
    string | undefined
  >();

  const pickImage = async () => {
    // Expo Image Picker
  };

  const submit = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={
          styles.content
        }
      >
        <AppCard style={styles.card}>
          <AppText style={styles.heading}>
            Sell Your Crop
          </AppText>

          <AppInput
            label="Crop Name"
            placeholder="Enter crop"
            value={crop}
            onChangeText={setCrop}
          />

          <AppInput
            label="Quantity"
            placeholder="100"
            keyboardType="numeric"
            value={quantity}
            onChangeText={setQuantity}
          />

          <AppInput
            label="Unit"
            placeholder="Kg"
            value={unit}
            onChangeText={setUnit}
          />

          <AppInput
            label="Price Per Unit"
            placeholder="₹25"
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          <AppInput
            label="Location"
            placeholder="Village / City"
            value={location}
            onChangeText={setLocation}
          />

          <AppInput
            label="Description"
            placeholder="Describe crop quality..."
            multiline
            numberOfLines={5}
            value={description}
            onChangeText={
              setDescription
            }
          />

          <View style={styles.imageBox}>
            {image ? (
              <Image
                source={{ uri: image }}
                style={styles.image}
              />
            ) : (
              <>
                <Ionicons
                  name="image-outline"
                  size={48}
                  color="#999"
                />

                <AppText
                  style={styles.upload}
                >
                  Upload Crop Image
                </AppText>
              </>
            )}
          </View>

          <AppButton
            title="Choose Image"
            variant="outline"
            onPress={pickImage}
            style={styles.margin}
          />

          <AppButton
            title="Publish Listing"
            onPress={submit}
          />
        </AppCard>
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

  card: {
    padding: 20,
  },

  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  imageBox: {
    height: 180,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#DDD",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },

  upload: {
    marginTop: 12,
    color: "#666",
  },

  image: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
  },

  margin: {
    marginBottom: 16,
  },
});