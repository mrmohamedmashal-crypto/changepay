import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function WelcomeScreen() {
  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.title}>ChangePay</Text>
        <Text style={styles.subtitle}>
          Instant micro-payments for everyday change.
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Fast. Fair. Secure.</Text>
        <Text style={styles.cardText}>
          Send or request small amounts from friends, split costs, and keep your
          change moving.
        </Text>
      </View>
      <PrimaryButton label="Get Started" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: 20,
    marginBottom: 24
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: theme.colors.ink
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: theme.colors.slate
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 24
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6
  },
  cardText: {
    color: theme.colors.slate
  }
});

