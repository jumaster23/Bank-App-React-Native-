import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BottomNav } from '@/components/bottom-nav';
import { BankTheme } from '@/constants/bank-theme';
import { formatCurrency, getBankData, makeTransfer } from '@/data/bank-data';

const bills = [
  { id: 'power', name: 'Metro Energy', amount: 84.2 },
  { id: 'internet', name: 'Fiber One', amount: 59.0 },
  { id: 'phone', name: 'City Mobile', amount: 42.5 },
];

export default function PaymentsScreen() {
  const [availableBalance, setAvailableBalance] = useState(0);
  const [processingId, setProcessingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const data = await getBankData();
    setAvailableBalance(data.balance);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData().catch(() => undefined);
    }, [loadData])
  );

  const handlePayBill = async (name: string, amount: number, id: string) => {
    if (processingId) {
      return;
    }

    setProcessingId(id);
    try {
      const updated = await makeTransfer({ to: name, amount, note: 'Bill payment' });
      setAvailableBalance(updated.balance);
      Alert.alert('Payment sent', `${formatCurrency(amount)} paid to ${name}.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Payment failed.';
      Alert.alert('Error', message);
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>PAYMENTS</Text>
        <Text style={styles.title}>Settle your monthly bills.</Text>
        <Text style={styles.subtitle}>Real outgoing payments are written to your JSON ledger.</Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Available for payments</Text>
          <Text style={styles.summaryValue}>{formatCurrency(availableBalance)}</Text>
        </View>

        <View style={styles.listCard}>
          {bills.map((bill) => (
            <View key={bill.id} style={styles.billRow}>
              <View>
                <Text style={styles.billName}>{bill.name}</Text>
                <Text style={styles.billMeta}>Due now</Text>
              </View>

              <View style={styles.billRight}>
                <Text style={styles.billAmount}>{formatCurrency(bill.amount)}</Text>
                <Pressable
                  style={[styles.payButton, processingId === bill.id && styles.payButtonDisabled]}
                  onPress={() => handlePayBill(bill.name, bill.amount, bill.id)}>
                  <Text style={styles.payButtonText}>{processingId === bill.id ? 'Paying...' : 'Pay'}</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BankTheme.colors.canvas,
  },
  content: {
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  kicker: {
    color: '#8A6B44',
    fontSize: 12,
    letterSpacing: 2,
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
  summaryCard: {
    borderRadius: 24,
    backgroundColor: BankTheme.colors.ink,
    padding: 20,
    marginBottom: 18,
  },
  summaryLabel: {
    color: '#9FAFC2',
    fontSize: 12,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  summaryValue: {
    color: BankTheme.colors.surface,
    fontSize: 34,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  listCard: {
    borderRadius: 24,
    backgroundColor: BankTheme.colors.surface,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    padding: 16,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#D8C9B6',
  },
  billName: {
    color: BankTheme.colors.text,
    fontSize: 15,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  billMeta: {
    color: BankTheme.colors.textMuted,
    fontSize: 12,
    marginTop: 3,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  billRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  billAmount: {
    color: BankTheme.colors.text,
    fontSize: 15,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  payButton: {
    borderRadius: 14,
    backgroundColor: BankTheme.colors.accentStrong,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  payButtonDisabled: {
    opacity: 0.7,
  },
  payButtonText: {
    color: BankTheme.colors.ink,
    fontSize: 13,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
});
