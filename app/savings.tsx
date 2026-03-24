import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BottomNav } from '@/components/bottom-nav';
import { BankTheme } from '@/constants/bank-theme';
import { formatCurrency, getBankData, makeTransfer, type Transaction } from '@/data/bank-data';

export default function SavingsScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [processingAmount, setProcessingAmount] = useState<number | null>(null);

  const loadData = useCallback(async () => {
    const data = await getBankData();
    setTransactions(data.transactions);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData().catch(() => undefined);
    }, [loadData])
  );

  const savedTotal = useMemo(
    () => transactions.filter((item) => item.title === 'Savings Vault').reduce((sum, item) => sum + item.amount, 0),
    [transactions]
  );

  const handleSave = async (amount: number) => {
    if (processingAmount) {
      return;
    }

    setProcessingAmount(amount);
    try {
      const updated = await makeTransfer({ to: 'Savings Vault', amount, note: 'Savings contribution' });
      setTransactions(updated.transactions);
      Alert.alert('Saved', `${formatCurrency(amount)} moved to Savings Vault.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Savings transfer failed.';
      Alert.alert('Error', message);
    } finally {
      setProcessingAmount(null);
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>SAVINGS</Text>
        <Text style={styles.title}>Build your emergency cushion.</Text>
        <Text style={styles.subtitle}>Move money into a dedicated savings bucket directly from the dashboard.</Text>

        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>Saved so far</Text>
          <Text style={styles.heroValue}>{formatCurrency(savedTotal)}</Text>
          <Text style={styles.heroMeta}>Tracked from Savings Vault transactions in your JSON ledger.</Text>
        </View>

        <View style={styles.panel}>
          {[50, 100, 250].map((amount) => (
            <Pressable key={amount} style={styles.saveRow} onPress={() => handleSave(amount)}>
              <View>
                <Text style={styles.saveRowTitle}>Move {formatCurrency(amount)}</Text>
                <Text style={styles.saveRowMeta}>Transfer into your savings vault</Text>
              </View>
              <Text style={styles.saveRowAction}>{processingAmount === amount ? 'Saving...' : 'Save'}</Text>
            </Pressable>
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
  heroCard: {
    borderRadius: 24,
    backgroundColor: '#F0E1CC',
    padding: 20,
    marginBottom: 18,
  },
  heroLabel: {
    color: '#7A5B37',
    fontSize: 12,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  heroValue: {
    color: BankTheme.colors.text,
    fontSize: 34,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  heroMeta: {
    color: BankTheme.colors.textMuted,
    fontSize: 13,
    lineHeight: 20,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  panel: {
    borderRadius: 24,
    backgroundColor: BankTheme.colors.surface,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    padding: 16,
  },
  saveRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#D8C9B6',
  },
  saveRowTitle: {
    color: BankTheme.colors.text,
    fontSize: 15,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  saveRowMeta: {
    color: BankTheme.colors.textMuted,
    fontSize: 12,
    marginTop: 3,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  saveRowAction: {
    color: '#7C5B34',
    fontSize: 13,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
});