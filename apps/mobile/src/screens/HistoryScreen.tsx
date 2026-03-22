import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { theme } from "../theme";

const items = [
  { id: "1", title: "Sent to Omar", amount: "- EGP 1.25" },
  { id: "2", title: "Received from Nada", amount: "+ EGP 0.50" },
  { id: "3", title: "Top up", amount: "+ EGP 10.00" }
];

export function HistoryScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Transaction history</Text>
      <View style={styles.card}>
        {items.map((item) => (
          <View key={item.id} style={styles.row}>
            <Text>{item.title}</Text>
            <Text style={styles.amount}>{item.amount}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 12,
    color: theme.colors.ink
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    padding: 16
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10
  },
  amount: {
    fontWeight: "600"
  }
});

