import React from "react";

import {
  FlatList,
  FlatListProps,
} from "react-native";

type Props<T> =
  FlatListProps<T>;

export default function AppHorizontalList<T>(
  props: Props<T>
) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={
        false
      }
      keyExtractor={(_, index) =>
        index.toString()
      }
      {...props}
    />
  );
}