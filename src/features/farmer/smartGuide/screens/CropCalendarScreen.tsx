import React from "react";
import { FlatList } from "react-native";

import {
  AppContainer,
  AppHeader,
} from "@/components/ui";

import {
  CalendarEventCard,
} from "../components";

import {
  CALENDAR_TASKS,
} from "../data/smartGuide.data";

export default function CropCalendarScreen() {
  return (
    <AppContainer>
      <AppHeader
        title="Crop Calendar"
        showBackButton
      />

      <FlatList
        data={CALENDAR_TASKS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <CalendarEventCard item={item} />
        )}
      />
    </AppContainer>
  );
}