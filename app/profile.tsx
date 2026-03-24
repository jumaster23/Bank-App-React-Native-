import { useRouter } from 'expo-router';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { BottomNav } from '@/components/bottom-nav';
import { BankTheme } from '@/constants/bank-theme';
import { resetBankData } from '@/data/bank-data';

export default function ProfileScreen() {
  const router = useRouter();

  const handleReset = async () => {
    await resetBankData();
    Alert.alert('Data reset', 'JSON test data restored to defaults.');
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.kicker}>ACCOUNT</Text>
        <Text style={styles.title}>Demo Profile</Text>
        <Text style={styles.subtitle}>Control test data, inspect the flow, and return to the dashboard.</Text>

        <Pressable style={styles.button} onPress={handleReset}>
          <Text style={styles.buttonText}>Reset JSON Data</Text>
        </Pressable>

        <Pressable style={styles.secondaryButton} onPress={() => router.replace('/')}>
          <Text style={styles.secondaryButtonText}>Log out</Text>
        </Pressable>

        <Pressable style={styles.linkButton} onPress={() => router.push('/home')}>
          <Text style={styles.linkButtonText}>Back to dashboard</Text>
        </Pressable>
      </View>
      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BankTheme.colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingBottom: 100,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: BankTheme.colors.surface,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    borderRadius: 24,
    padding: 22,
  },
  kicker: {
    color: '#8A6B44',
    fontSize: 12,
    letterSpacing: 1.8,
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  title: {
    color: BankTheme.colors.text,
    fontSize: 34,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  subtitle: {
    color: BankTheme.colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 18,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  button: {
    height: 54,
    borderRadius: 18,
    backgroundColor: BankTheme.colors.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: BankTheme.colors.surface,
    fontSize: 15,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  secondaryButton: {
    height: 50,
    borderRadius: 18,
    backgroundColor: BankTheme.colors.accentStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: BankTheme.colors.ink,
    fontSize: 15,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  linkButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  linkButtonText: {
    color: BankTheme.colors.inkSoft,
    fontSize: 14,
    textDecorationLine: 'underline',
    fontFamily: Platform.select({ ios: 'AvenirNext-Medium', android: 'sans-serif-medium' }),
  },
});
