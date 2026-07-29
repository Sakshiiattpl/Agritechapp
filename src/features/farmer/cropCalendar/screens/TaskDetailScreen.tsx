import React from "react";

import {
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppRefreshContainer,
  AppText,
} from "@/components/ui";

import useCropCalendar from "../hooks/useCropCalendar";

export default function TaskDetailScreen() {
  const {
    refreshing,
    refresh,
    tasks,
  } = useCropCalendar();

  const task = tasks[0];

  if (!task) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppRefreshContainer
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={styles.content}
      >
        <AppCard style={styles.hero}>
          <View style={styles.icon}>
            <Ionicons
              name="leaf"
              size={42}
              color="#2E7D32"
            />
          </View>

          <AppText style={styles.title}>
            {task.title}
          </AppText>

          <AppText style={styles.description}>
            {task.description}
          </AppText>
        </AppCard>

        <AppText style={styles.heading}>
          Task Information
        </AppText>

        <AppCard style={styles.infoCard}>
          <InfoRow
            label="Status"
            value={task.status}
          />

          <InfoRow
            label="Category"
            value="Crop Management"
          />

          <InfoRow
            label="Assigned Date"
            value="Today"
          />

          <InfoRow
            label="Expected Time"
            value="30 Minutes"
          />
        </AppCard>

        <AppText style={styles.heading}>
          Instructions
        </AppText>

        <AppCard style={styles.infoCard}>
          <Instruction
            text="Prepare required equipment."
          />

          <Instruction
            text="Follow the recommended dosage."
          />

          <Instruction
            text="Complete the task before sunset."
          />

          <Instruction
            text="Update the completion status."
          />
        </AppCard>

        <AppButton
          title="Mark as Completed"
          style={styles.button}
          onPress={() => {}}
        />
      </AppRefreshContainer>
    </SafeAreaView>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <AppText style={styles.label}>
        {label}
      </AppText>

      <AppText style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

function Instruction({
  text,
}: {
  text: string;
}) {
  return (
    <View style={styles.instruction}>
      <Ionicons
        name="checkmark-circle"
        size={18}
        color="#2E7D32"
      />

      <AppText style={styles.instructionText}>
        {text}
      </AppText>
    </View>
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

  hero: {
    alignItems: "center",
    padding: 24,
    borderRadius: 20,
  },

  icon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
  },

  description: {
    marginTop: 12,
    textAlign: "center",
    color: "#666",
    lineHeight: 22,
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 28,
    marginBottom: 12,
  },

  infoCard: {
    padding: 18,
    borderRadius: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  label: {
    color: "#666",
    fontSize: 15,
  },

  value: {
    fontWeight: "700",
    fontSize: 15,
  },

  instruction: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  instructionText: {
    marginLeft: 10,
    flex: 1,
    lineHeight: 22,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#2E7D32",
  },
});