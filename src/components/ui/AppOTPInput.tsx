import React, {
  useEffect,
  useRef,
} from "react";

import {
  View,
  TextInput,
  StyleSheet,
} from "react-native";

interface Props {
  value: string;

  length?: number;

  onChange: (otp: string) => void;

  autoFocus?: boolean;

  editable?: boolean;
}

export default function AppOTPInput({
  value,
  length = 6,
  onChange,
  autoFocus = true,
  editable = true,
}: Props) {
  const inputs = useRef<
    Array<TextInput | null>
  >([]);

  useEffect(() => {
    if (
      autoFocus &&
      inputs.current[0]
    ) {
      inputs.current[0]?.focus();
    }
  }, [autoFocus]);

  function updateDigit(
    text: string,
    index: number
  ) {
    const clean = text.replace(
      /\D/g,
      ""
    );

    // Paste support
    if (clean.length > 1) {
      onChange(clean.slice(0, length));

      const lastIndex = Math.min(
        clean.length - 1,
        length - 1
      );

      inputs.current[lastIndex]?.focus();

      return;
    }

    const chars = value
      .padEnd(length, " ")
      .split("");

    chars[index] =
      clean || " ";

    const next = chars
      .join("")
      .trimEnd();

    onChange(next);

    if (
      clean &&
      index < length - 1
    ) {
      inputs.current[
        index + 1
      ]?.focus();
    }
  }

  function handleBackspace(
    key: string,
    index: number
  ) {
    if (
      key === "Backspace" &&
      !value[index] &&
      index > 0
    ) {
      inputs.current[
        index - 1
      ]?.focus();
    }
  }

  return (
    <View style={styles.container}>
      {Array.from({
        length,
      }).map((_, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
  inputs.current[index] = ref;
}}
          value={
            value[index] ?? ""
          }
          editable={editable}
          keyboardType="number-pad"
          maxLength={length}
          style={styles.input}
          onChangeText={(text) =>
            updateDigit(
              text,
              index
            )
          }
          onKeyPress={({ nativeEvent }) =>
            handleBackspace(
              nativeEvent.key,
              index
            )
          }
        />
      ))}
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flexDirection: "row",

      justifyContent:
        "space-between",

      marginVertical: 24,
    },

    input: {
      width: 52,

      height: 60,

      borderRadius: 16,

      borderWidth: 1,

      borderColor: "#D9D9D9",

      textAlign: "center",

      fontSize: 22,

      fontWeight: "700",

      backgroundColor:
        "#FFFFFF",
    },
  });