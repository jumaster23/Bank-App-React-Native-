import { useCallback, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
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
import { formatCurrency, getBankData, makeTransfer } from '@/data/bank-data';

export default function TransferScreen() {
  const router = useRouter();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableBalance, setAvailableBalance] = useState(0);

  const loadBalance = useCallback(async () => {
    const data = await getBankData();
    setAvailableBalance(data.balance);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadBalance().catch(() => undefined);
    }, [loadBalance])
  );

  const handleTransfer = async () => {
    if (isSubmitting) {
      return;
    }

    const parsedAmount = Number(amount);

    if (!recipient.trim()) {
      Alert.alert('Validation', 'Recipient is required.');
      return;
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Validation', 'Enter a valid amount greater than zero.');
      return;
    }

    setIsSubmitting(true);

    try {
      await makeTransfer({ to: recipient, amount: parsedAmount, note });
      Alert.alert('Transfer complete', `You sent ${formatCurrency(parsedAmount)} successfully.`, [
        {
          text: 'Go to Home',
          onPress: () => router.replace('/home'),
        },
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Transfer failed.';
      Alert.alert('Error', message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View pointerEvents="none" style={styles.glowTop} />
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.heroPanel}>
            <Text style={styles.kicker}>SEND FUNDS</Text>
            <Text style={styles.title}>Transfer money with confidence.</Text>
            <Text style={styles.subtitle}>Every transfer is stored in your local JSON test ledger.</Text>

            <View style={styles.balanceStrip}>
              <Text style={styles.balanceStripLabel}>Available now</Text>
              <Text style={styles.balanceStripValue}>{formatCurrency(availableBalance)}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Recipient</Text>
            <TextInput
              style={styles.input}
              value={recipient}
              onChangeText={setRecipient}
              placeholder="John Doe"
              placeholderTextColor="#9f9f9f"
            />

            <View style={styles.quickRecipients}>
              {['Mia', 'Daniel', 'Landlord'].map((name) => (
                <Pressable key={name} style={styles.recipientChip} onPress={() => setRecipient(name)}>
                  <Text style={styles.recipientChipText}>{name}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Amount (USD)</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              placeholder="50.00"
              keyboardType="decimal-pad"
              placeholderTextColor="#9f9f9f"
            />

            <View style={styles.quickAmounts}>
              {[25, 50, 100].map((value) => (
                <Pressable key={value} style={styles.amountChip} onPress={() => setAmount(`${value}`)}>
                  <Text style={styles.amountChipText}>${value}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Note</Text>
            <TextInput
              style={[styles.input, styles.noteInput]}
              value={note}
              onChangeText={setNote}
              placeholder="Payment for dinner"
              placeholderTextColor="#9f9f9f"
              multiline
            />

            <Pressable
              style={[styles.primaryButton, isSubmitting && styles.buttonDisabled]}
              onPress={handleTransfer}
              disabled={isSubmitting}
            >
              <Text style={styles.primaryButtonText}>{isSubmitting ? 'Processing...' : 'Send Transfer'}</Text>
            </Pressable>

            <Pressable style={styles.secondaryButton} onPress={() => router.push('/activity')}>
              <Text style={styles.secondaryButtonText}>View Activity</Text>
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
    marginBottom: 18,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  balanceStrip: {
    borderRadius: 18,
    backgroundColor: '#122946',
    padding: 14,
  },
  balanceStripLabel: {
    color: '#9CACBF',
    fontSize: 12,
    marginBottom: 4,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  balanceStripValue: {
    color: BankTheme.colors.surface,
    fontSize: 28,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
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
  quickRecipients: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  recipientChip: {
    borderRadius: 999,
    backgroundColor: '#F1E4D3',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  recipientChipText: {
    color: '#654928',
    fontSize: 13,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  noteInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  quickAmounts: {
    flexDirection: 'row',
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
