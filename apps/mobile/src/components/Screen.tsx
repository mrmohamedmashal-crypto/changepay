import React, { ReactNode } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import { theme } from "../theme";

type Props = {
  children: ReactNode;
};

export function Screen({ children }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.cream
  },
  container: {
    flex: 1,
    padding: 20
  }
});

