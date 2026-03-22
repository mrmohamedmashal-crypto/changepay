import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { theme } from "./src/theme";
import {
  AddMoneyScreen,
  HistoryScreen,
  HomeScreen,
  MerchantScreen,
  OtpVerifyScreen,
  PhoneSignUpScreen,
  QrReceiveScreen,
  RequestMoneyScreen,
  SendMoneyScreen,
  WalletScreen,
  WelcomeScreen,
  WithdrawScreen
} from "./src/screens";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.cream },
          headerTintColor: theme.colors.ink
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="SignUp" component={PhoneSignUpScreen} />
        <Stack.Screen name="Otp" component={OtpVerifyScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Send" component={SendMoneyScreen} />
        <Stack.Screen name="Request" component={RequestMoneyScreen} />
        <Stack.Screen name="Wallet" component={WalletScreen} />
        <Stack.Screen name="History" component={HistoryScreen} />
        <Stack.Screen name="AddMoney" component={AddMoneyScreen} />
        <Stack.Screen name="Withdraw" component={WithdrawScreen} />
        <Stack.Screen name="QrReceive" component={QrReceiveScreen} />
        <Stack.Screen name="Merchant" component={MerchantScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

