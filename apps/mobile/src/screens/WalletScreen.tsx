import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function WalletScreen() {
  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.label}>Available balance</Text>
        <Text style={styles.value}>EGP 12.50</Text>
      </View>
      <View style={styles.actions}>
        <PrimaryButton label="Add Money" />
        <PrimaryButton label="Withdraw" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16
  },
  label: {
    color: theme.colors.slate
  },
  value: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 6
  },
  actions: {
    gap: 10
  }
});

