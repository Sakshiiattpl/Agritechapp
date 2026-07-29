import React, { useRef, useState } from "react";

import { FlatList, StatusBar, StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { router } from "expo-router";

import { AppButton } from "@/components/ui";

import { SkipButton, OnboardingCard, OnboardingDots } from "../components";

import { onboardingData as rawOnboardingData } from "../data/onboarding";

// Defensive fallback: if the data file's export is ever empty,
// missing, or the wrong shape, this stops FlatList from calling
// renderItem with an undefined item.
const onboardingData = rawOnboardingData ?? [];

export default function OnboardingScreen() {
  const flatListRef = useRef<FlatList>(null);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const [currentIndex, setCurrentIndex] = useState(0);

  const isLast = currentIndex === onboardingData.length - 1;

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
    flatListRef.current?.scrollToIndex({ index, animated: true });
  };

  const next = () => {
    if (!isLast) {
      goToIndex(currentIndex + 1);
    } else {
      router.push("/(auth)/login");
    }
  };

  return (
    // No SafeAreaView here — image must bleed under status bar / notch
    <View style={[styles.container, { width, height }]}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <FlatList
        ref={flatListRef}
        horizontal
        pagingEnabled
        data={onboardingData}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width
          );
          setCurrentIndex(index);
        }}
        renderItem={({ item }) => (
          // Explicit width AND height — flex:1 alone doesn't reliably
          // resolve a height for horizontal FlatList rows on web, which
          // was why the image fell back to its natural size.
          <View style={{ width, height }}>
            <OnboardingCard item={item} />
          </View>
        )}
        style={StyleSheet.absoluteFill}
      />

      {/* Only this bottom block respects safe area — buttons never hide behind  indicator */}
      <View style={[styles.bottom, { paddingBottom: insets.bottom + 16 }]}>
        {isLast ? (
          <>
            <OnboardingDots total={onboardingData.length} active={currentIndex} />
            <AppButton title="Get Started" style={styles.fullButton} onPress={next} />
          </>
        ) : (
          <View style={styles.row}>
            <SkipButton onPress={() => router.push("/(auth)/login")} />
            <OnboardingDots total={onboardingData.length} active={currentIndex} />
            <AppButton title="Next" style={styles.button} onPress={next} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#000",
    overflow: "hidden",
  },

  bottom: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 24,
    paddingTop: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  button: {
    width: 120,
    borderRadius: 14,
  },

  fullButton: {
    width: "100%",
    borderRadius: 14,
    marginTop: 20,
  },
});