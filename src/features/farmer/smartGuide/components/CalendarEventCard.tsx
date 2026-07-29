import React from "react";
import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui";
import { CalendarTask } from "../types";

interface Props {
  item: CalendarTask;
}

export default function CalendarEventCard({
  item,
}: Props) {
  return (
    <View style={styles.card}>
<AppText
  size="lg"
  weight="semiBold"
>
  {item.title}
</AppText>

      <AppText color="secondary">
        {item.date}
      </AppText>

      <AppText>
        {item.description}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
});