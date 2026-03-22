import React from "react";
import { StyleSheet, Text } from "react-native";
import { Screen } from "../components/Screen";
import { Field } from "../components/Field";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function SendMoneyScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Send money</Text>
      <Field label="Amount (EGP)" placeholder="1.50" />
      <Field label="Recipient phone" placeholder="+201000000002" />
      <Field label="Or scan QR" placeholder="Scan QR payload" />
      <PrimaryButton label="Send" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 16,
    color: theme.colors.ink
  }
});

