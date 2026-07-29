import React, { useState } from "react";

import { Modal, Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppCard, AppText } from "@/components/ui";
import type { CropOption } from "../types";

interface Props {
  selectedCrop: string;
  options: CropOption[];
  onSelect: (cropName: string) => void;
}

export default function CropSelector({ selectedCrop, options, onSelect }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Pressable onPress={() => setVisible(true)}>
        <AppCard style={styles.selector}>
          <View>
            <AppText style={styles.label}>Select Crop</AppText>
            <AppText style={styles.value}>{selectedCrop}</AppText>
          </View>

          <Ionicons name="chevron-down" size={20} color="#666" />
        </AppCard>
      </Pressable>

      <Modal visible={visible} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
          <View style={styles.sheet}>
            {options.map((item) => (
              <Pressable
                key={item.id}
                style={styles.option}
                onPress={() => {
                  onSelect(item.name);
                  setVisible(false);
                }}
              >
                <AppText
                  style={[
                    styles.optionText,
                    item.name === selectedCrop && styles.optionTextActive,
                  ]}
                >
                  {item.name}
                </AppText>

                {item.name === selectedCrop && (
                  <Ionicons name="checkmark" size={18} color="#2E7D32" />
                )}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  selector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: "#8A8A8A",
    marginBottom: 4,
  },
  value: {
    fontSize: 17,
    fontWeight: "700",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 12,
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  optionText: {
    fontSize: 16,
  },
  optionTextActive: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
