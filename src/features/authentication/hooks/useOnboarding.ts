import { useRef, useState } from "react";

import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Dimensions,
} from "react-native";

import { router } from "expo-router";

import {
  onboardingData,
} from "../data/onboarding";

import {
  completeOnboarding,
} from "../utils/onboardingStorage";

const WIDTH =
  Dimensions.get("window").width;

export default function useOnboarding() {
  const flatListRef =
    useRef<FlatList>(null);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const onScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x /
        WIDTH
    );

    setCurrentIndex(index);
  };

  function next() {
    if (
      currentIndex <
      onboardingData.length - 1
    ) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
      });

      return;
    }

    completeOnboarding();

    router.replace(
      "/(auth)/welcome"
    );
  }

  function skip() {
    completeOnboarding();

    router.replace(
      "/(auth)/welcome"
    );
  }

  return {
    currentIndex,

    flatListRef,

    onScroll,

    next,

    skip,

    data: onboardingData,
  };
}