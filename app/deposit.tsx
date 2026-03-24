import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { BottomNav } from '@/components/bottom-nav';
import { BankTheme } from '@/constants/bank-theme';
import { addFunds, formatCurrency } from '@/data/bank-data';

export default function DepositScreen() {
  const router = useRouter();
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDeposit = async () => {
    if (isSubmitting) {
      return;
    }

    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Validation', 'Enter a valid deposit amount greater than zero.');
      return;
    }

    setIsSubmitting(true);

    try {
      await addFunds(parsedAmount);
      Alert.alert(
        'Deposit complete',
        `${formatCurrency(parsedAmount)} was added successfully${note.trim() ? `\n\nNote: ${note.trim()}` : ''}.`,
        [{ text: 'Go to Home', onPress: () => router.replace('/home') }]
      );
      setAmount('');
      setNote('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Deposit failed.';
      Alert.alert('Error', message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View pointerEvents="none" style={styles.glowTop} />
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.heroPanel}>
            <Text style={styles.kicker}>ADD FUNDS</Text>
            <Text style={styles.title}>Deposit any amount you want.</Text>
            <Text style={styles.subtitle}>A flexible deposit form for testing, with optional notes saved in your banking flow.</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Deposit Amount (USD)</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              placeholder="250.00"
              keyboardType="decimal-pad"
              placeholderTextColor="#8e9094"
            />

            <View style={styles.quickAmounts}>
              {[100, 250, 500, 1000].map((value) => (
                <Pressable key={value} style={styles.amountChip} onPress={() => setAmount(`${value}`)}>
                  <Text style={styles.amountChipText}>${value}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Reference Note</Text>
            <TextInput
              style={[styles.input, styles.noteInput]}
              value={note}
              onChangeText={setNote}
              placeholder="Cash deposit, paycheck, transfer in..."
              placeholderTextColor="#8e9094"
              multiline
            />

            <Pressable style={[styles.primaryButton, isSubmitting && styles.buttonDisabled]} onPress={handleDeposit} disabled={isSubmitting}>
              <Text style={styles.primaryButtonText}>{isSubmitting ? 'Depositing...' : 'Confirm Deposit'}</Text>
            </Pressable>

            <Pressable style={styles.secondaryButton} onPress={() => router.push('/activity')}>
              <Text style={styles.secondaryButtonText}>View Updated Activity</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BankTheme.colors.canvas,
  },
  glowTop: {
    position: 'absolute',
    top: -100,
    right: -60,
    width: 230,
    height: 230,
    borderRadius: 120,
    backgroundColor: '#D9A96A',
    opacity: 0.18,
  },
  content: {
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  heroPanel: {
    backgroundColor: BankTheme.colors.ink,
    borderRadius: 28,
    padding: 20,
    marginBottom: 18,
  },
  kicker: {
    color: BankTheme.colors.accentStrong,
    fontSize: 12,
    letterSpacing: 1.8,
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  title: {
    color: BankTheme.colors.surface,
    fontSize: 34,
    lineHeight: 38,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  subtitle: {
    color: '#B3BFCD',
    fontSize: 14,
    lineHeight: 21,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  card: {
    backgroundColor: BankTheme.colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    padding: 18,
  },
  label: {
    color: '#304252',
    marginBottom: 6,
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  input: {
    backgroundColor: '#FFFCF8',
    borderWidth: 1,
    borderColor: '#D5C4AE',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: BankTheme.colors.text,
    marginBottom: 14,
    fontSize: 16,
  },
  noteInput: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  quickAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  amountChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D5BFA2',
    backgroundColor: '#FFFDF9',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  amountChipText: {
    color: '#2A3F45',
    fontSize: 13,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  primaryButton: {
    height: 54,
    borderRadius: 18,
    backgroundColor: BankTheme.colors.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: BankTheme.colors.surface,
    fontSize: 16,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  secondaryButton: {
    height: 50,
    borderRadius: 18,
    backgroundColor: BankTheme.colors.accentStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  secondaryButtonText: {
    color: BankTheme.colors.ink,
    fontSize: 15,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
});