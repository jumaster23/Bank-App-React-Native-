import { Stack } from 'expo-router';

import { BankTheme } from '@/constants/bank-theme';


export default function RootLayout() {


  return (
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: BankTheme.colors.ink },
          headerTintColor: BankTheme.colors.surface,
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: BankTheme.colors.canvas },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="home" options={{ title: 'Home' }} />
        <Stack.Screen name="deposit" options={{ title: 'Deposit' }} />
        <Stack.Screen name="transfer" options={{ title: 'Transfer' }} />
        <Stack.Screen name="activity" options={{ title: 'Activity' }} />
        <Stack.Screen name="cards" options={{ title: 'Cards' }} />
        <Stack.Screen name="payments" options={{ title: 'Payments' }} />
        <Stack.Screen name="savings" options={{ title: 'Savings' }} />
        <Stack.Screen name="profile" options={{ title: 'Profile' }} />
      </Stack>

  );
}
