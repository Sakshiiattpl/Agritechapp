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
  AppInput,
} from "@/components/ui";
import {
  Pressable,
} from "react-native";

interface Props {
  value: string;
  onChange: (text: string) => void;
  onSend: () => void;
}

export default function AIInputBar({
  value,
  onChange,
  onSend,
}: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.input}>
        <AppInput
          placeholder="Ask Kisan AI..."
          value={value}
          onChangeText={onChange}
        />
      </View>

      <Pressable
  style={styles.sendButton}
  onPress={onSend}
>
  <Ionicons
    name="send"
    size={20}
    color="#FFF"
  />
</Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  sendButton: {
  width: 52,
  height: 52,
  borderRadius: 26,
  backgroundColor: "#2E7D32",
  justifyContent: "center",
  alignItems: "center",
},

  input: {
    flex: 1,
    marginRight: 12,
  },
});