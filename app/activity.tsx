import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Platform, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BottomNav } from '@/components/bottom-nav';
import { BankTheme } from '@/constants/bank-theme';
import { formatCurrency, formatDateTime, getBankData, type Transaction } from '@/data/bank-data';

export default function ActivityScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadTransactions = useCallback(async () => {
    try {
      const data = await getBankData();
      setTransactions(data.transactions);
    } catch {
      setTransactions([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [loadTransactions])
  );

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadTransactions();
    setIsRefreshing(false);
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} tintColor="#335c67" />}
      >
        <View style={styles.heroPanel}>
          <Text style={styles.kicker}>LEDGER</Text>
          <Text style={styles.title}>Every movement, all in one place.</Text>
          <Text style={styles.subtitle}>A clean audit trail loaded from your local banking JSON file.</Text>
        </View>

        <View style={styles.card}>
          {transactions.map((item) => (
            <View key={item.id} style={styles.row}>
              <View style={styles.left}>
                <Text style={styles.name}>{item.title}</Text>
                <Text style={styles.meta}>{item.note || 'No note'} · {formatDateTime(item.createdAt)}</Text>
              </View>
              <Text style={item.type === 'income' ? styles.income : styles.expense}>
                {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
              </Text>
            </View>
          ))}

          {transactions.length === 0 && (
            <Text style={styles.empty}>No transactions yet.</Text>
          )}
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
  heroPanel: {
    backgroundColor: BankTheme.colors.ink,
    borderRadius: 28,
    padding: 20,
    marginBottom: 18,
  },
  kicker: {
    color: BankTheme.colors.accentStrong,
    fontSize: 12,
    letterSpacing: 2,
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
    color: '#AEB8C5',
    fontSize: 14,
    lineHeight: 21,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  card: {
    backgroundColor: BankTheme.colors.surface,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    borderRadius: 22,
    padding: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#dfd0bb',
  },
  left: {
    flex: 1,
    paddingRight: 8,
  },
  name: {
    color: BankTheme.colors.text,
    fontSize: 15,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  meta: {
    color: BankTheme.colors.textMuted,
    fontSize: 12,
    marginTop: 2,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  income: {
    color: BankTheme.colors.success,
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  expense: {
    color: BankTheme.colors.danger,
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  empty: {
    color: BankTheme.colors.textMuted,
    textAlign: 'center',
    paddingVertical: 10,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
});
