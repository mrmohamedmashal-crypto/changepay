import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { theme } from "../theme";

export function QrReceiveScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Receive with QR</Text>
      <View style={styles.qrBox}>
        <Text style={styles.qrText}>QR CODE</Text>
      </View>
      <Text style={styles.note}>
        Ask the sender to scan your QR to pay instantly.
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
  qrBox: {
    height: 220,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: theme.colors.ink,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.card
  },
  qrText: {
    letterSpacing: 2,
    color: theme.colors.slate
  },
  note: {
    marginTop: 16,
    color: theme.colors.slate
  }
});

