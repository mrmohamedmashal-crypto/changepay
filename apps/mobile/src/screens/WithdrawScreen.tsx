import React from "react";
import { StyleSheet, Text } from "react-native";
import { Screen } from "../components/Screen";
import { Field } from "../components/Field";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function WithdrawScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Withdraw money</Text>
      <Field label="Amount (EGP)" placeholder="5.00" />
      <Field label="Mobile wallet number" placeholder="+201000000999" />
      <PrimaryButton label="Withdraw" />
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

