import React from "react";
import {
  ScrollView,
  RefreshControl,
  ScrollViewProps,
  StyleSheet,
} from "react-native";

interface Props extends ScrollViewProps {
  refreshing: boolean;
  onRefresh: () => void;
  children: React.ReactNode;
}

export default function AppRefreshContainer({
  refreshing,
  onRefresh,
  children,
  contentContainerStyle,
  ...props
}: Props) {
  return (
    <ScrollView
      {...props}
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        contentContainerStyle,
      ]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      }
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      nestedScrollEnabled
      bounces
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    paddingBottom: 40,
  },
});