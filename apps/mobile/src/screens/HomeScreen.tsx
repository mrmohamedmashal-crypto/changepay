import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { PrimaryButton } from "../components/PrimaryButton";
import { theme } from "../theme";

export function HomeScreen() {
  return (
    <Screen>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Wallet balance</Text>
        <Text style={styles.balanceValue}>EGP 12.50</Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton label="Send Money" />
        <PrimaryButton label="Request Money" />
        <PrimaryButton label="Show QR" />
      </View>

      <View style={styles.activity}>
        <Text style={styles.sectionTitle}>Recent activity</Text>
        <View style={styles.activityItem}>
          <Text>Sent to Nour</Text>
          <Text style={styles.negative}>- EGP 1.00</Text>
        </View>
        <View style={styles.activityItem}>
          <Text>Received from Kareem</Text>
          <Text style={styles.positive}>+ EGP 0.75</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  balanceCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 18
  },
  balanceLabel: {
    color: theme.colors.slate
  },
  balanceValue: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 6
  },
  actions: {
    gap: 10,
    marginBottom: 18
  },
  activity: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    padding: 18
  },
  sectionTitle: {
    fontWeight: "600",
    marginBottom: 10
  },
  activityItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8
  },
  negative: {
    color: "#B91C1C"
  },
  positive: {
    color: "#047857"
  }
});

