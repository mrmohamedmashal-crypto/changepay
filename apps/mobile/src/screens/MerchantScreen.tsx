import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function MerchantScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Merchant dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.metricLabel}>Today revenue</Text>
        <Text style={styles.metricValue}>EGP 45.75</Text>
        <Text style={styles.metricLabel}>Payments</Text>
        <Text style={styles.metricValue}>32</Text>
      </View>
      <PrimaryButton label="Show Merchant QR" />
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
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16
  },
  metricLabel: {
    color: theme.colors.slate
  },
  metricValue: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8
  }
});

