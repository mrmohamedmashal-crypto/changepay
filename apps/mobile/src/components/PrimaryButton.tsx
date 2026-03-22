import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { theme } from "../theme";

type Props = {
  label: string;
  onPress?: () => void;
};

export function PrimaryButton({ label, onPress }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.coral,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center"
  },
  text: {
    color: theme.colors.card,
    fontSize: 16,
    fontWeight: "600"
  }
});

