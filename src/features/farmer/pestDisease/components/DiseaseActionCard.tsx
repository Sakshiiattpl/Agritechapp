import React from "react";

import {
  StyleSheet,
  View,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  AppButton,
  AppCard,
  AppText,
} from "@/components/ui";

interface Props {
  result: {
    symptoms: string[];
    treatment: string[];
    prevention: string[];
  };

  onAskAI?: () => void;

  onSave?: () => void;
}

export default function DiseaseActionCard({
  result,
  onAskAI,
  onSave,
}: Props) {
  return (
    <AppCard style={styles.card}>
      <Section
        icon="warning"
        title="Symptoms"
        color="#F57C00"
        items={result.symptoms}
      />

      <Section
        icon="medkit"
        title="Treatment"
        color="#2E7D32"
        items={result.treatment}
      />

      <Section
        icon="shield-checkmark"
        title="Prevention"
        color="#1565C0"
        items={result.prevention}
      />

      <View style={styles.buttonRow}>
        <AppButton
          title="Ask AI"
          onPress={onAskAI}
          style={styles.button}
        />

        <AppButton
          title="Save Report"
          variant="outline"
          onPress={onSave}
          style={styles.button}
        />
      </View>
    </AppCard>
  );
}

interface SectionProps {
  icon: keyof typeof Ionicons.glyphMap;

  title: string;

  color: string;

  items: string[];
}

function Section({
  icon,
  title,
  color,
  items,
}: SectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Ionicons
          name={icon}
          size={20}
          color={color}
        />

        <AppText style={styles.title}>
          {title}
        </AppText>
      </View>

      {items.map((item, index) => (
        <View
          key={index}
          style={styles.row}
        >
          <Ionicons
            name="checkmark-circle"
            size={16}
            color={color}
          />

          <AppText style={styles.item}>
            {item}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
  },

  section: {
    marginBottom: 24,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  title: {
    marginLeft: 8,
    fontSize: 18,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
  },

  item: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    lineHeight: 22,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 8,
  },

  button: {
    flex: 1,
  },
});