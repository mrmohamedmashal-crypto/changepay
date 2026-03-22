import React from "react";
import { StyleSheet, Text } from "react-native";
import { Screen } from "../components/Screen";
import { Field } from "../components/Field";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function AddMoneyScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Add money</Text>
      <Field label="Amount (EGP)" placeholder="10.00" />
      <Field label="Payment reference" placeholder="Card / wallet reference" />
      <PrimaryButton label="Add funds" />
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

