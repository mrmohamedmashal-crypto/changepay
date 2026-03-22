import React from "react";
import { StyleSheet, Text } from "react-native";
import { Screen } from "../components/Screen";
import { Field } from "../components/Field";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function OtpVerifyScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>
        Enter the 6-digit code sent to your phone.
      </Text>
      <Field label="OTP code" placeholder="123456" />
      <PrimaryButton label="Verify" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 6,
    color: theme.colors.ink
  },
  subtitle: {
    marginBottom: 16,
    color: theme.colors.slate
  }
});

