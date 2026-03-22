import React from "react";
import { StyleSheet, Text } from "react-native";
import { Screen } from "../components/Screen";
import { Field } from "../components/Field";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function PhoneSignUpScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Sign up with phone</Text>
      <Field label="Phone number" placeholder="+201000000001" />
      <PrimaryButton label="Send OTP" />
      <Text style={styles.note}>
        By continuing you agree to ChangePay Terms and Privacy.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 16,
    color: theme.colors.ink
  },
  note: {
    marginTop: 16,
    color: theme.colors.slate,
    fontSize: 12
  }
});

