import { useCallback, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { Alert, Platform, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BottomNav } from '@/components/bottom-nav';
import { BankTheme } from '@/constants/bank-theme';
import { formatCurrency, formatDateTime, getBankData, type BankData } from '@/data/bank-data';

export default function HomeScreen() {
  const router = useRouter();
  const [bankData, setBankData] = useState<BankData | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadBankData = useCallback(async () => {
    const latestData = await getBankData();
    setBankData(latestData);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadBankData().catch(() => {
        Alert.alert('Error', 'Could not load account data.');
      });
    }, [loadBankData])
  );

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await loadBankData();
    } finally {
      setIsRefreshing(false);
    }
  };

  if (!bankData) {
    return (
      <View style={styles.loadingScreen}>
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  const recentTransactions = bankData.transactions.slice(0, 5);

  return (
    <View style={styles.screen}>
      <View pointerEvents="none" style={styles.glowTop} />
      <View pointerEvents="none" style={styles.glowBottom} />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} tintColor="#335c67" />}
      >
        <View style={styles.heroPanel}>
          <View style={styles.heroRow}>
            <View>
              <Text style={styles.kicker}>AURORA PRIVATE</Text>
              <Text style={styles.greeting}>Good morning, {bankData.accountName}</Text>
              <Text style={styles.subtitle}>A premium dashboard for daily money movement.</Text>
            </View>

            <Pressable style={styles.profilePill} onPress={() => router.push('/profile')}>
              <Text style={styles.profilePillText}>Profile</Text>
            </Pressable>
          </View>

          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>{formatCurrency(bankData.balance)}</Text>
            <Text style={styles.balanceMeta}>Live from local JSON testing storage</Text>

            <View style={styles.balanceStatsRow}>
              <View style={styles.balanceStatBox}>
                <Text style={styles.balanceStatValue}>{bankData.transactions.length}</Text>
                <Text style={styles.balanceStatLabel}>Movements</Text>
              </View>
              <View style={styles.balanceStatBox}>
                <Text style={styles.balanceStatValue}>{recentTransactions.length}</Text>
                <Text style={styles.balanceStatLabel}>Recent</Text>
              </View>
            </View>

            <View style={styles.balanceActions}>
              <Pressable style={[styles.pillButton, styles.pillPrimary]} onPress={() => router.push('/transfer')}>
                <Text style={[styles.pillText, styles.pillTextPrimary]}>Send</Text>
              </Pressable>
              <Pressable style={styles.pillButton} onPress={() => router.push('/deposit')}>
                <Text style={styles.pillText}>Deposit</Text>
              </Pressable>
              <Pressable style={styles.pillButton} onPress={() => router.push('/cards')}>
                <Text style={styles.pillText}>My Cards</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.grid}>
          <Pressable style={[styles.tile, styles.tileDark]} onPress={() => router.push('/transfer')}>
            <Text style={[styles.tileTag, styles.tileTagLight]}>MOVE</Text>
            <Text style={[styles.tileTitle, styles.tileTitleLight]}>Transfer</Text>
            <Text style={[styles.tileText, styles.tileTextLight]}>Send money in under a minute.</Text>
          </Pressable>
          <Pressable style={[styles.tile, styles.tileWarm]} onPress={() => router.push('/payments')}>
            <Text style={styles.tileTag}>BILLS</Text>
            <Text style={styles.tileTitle}>Pay Bills</Text>
            <Text style={styles.tileText}>Electricity, internet, and phone.</Text>
          </Pressable>
          <Pressable style={styles.tile} onPress={() => router.push('/deposit')}>
            <Text style={styles.tileTag}>GOALS</Text>
            <Text style={styles.tileTitle}>Deposit</Text>
            <Text style={styles.tileText}>Choose any amount and add a memo.</Text>
          </Pressable>
          <Pressable style={styles.tile} onPress={() => router.push('/activity')}>
            <Text style={styles.tileTag}>DATA</Text>
            <Text style={styles.tileTitle}>Insights</Text>
            <Text style={styles.tileText}>See all transactions.</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          {recentTransactions.map((item) => (
            <View key={item.id} style={styles.activityRow}>
              <View style={styles.activityLeft}>
                <View style={[styles.activityDot, item.type === 'income' ? styles.activityDotIn : styles.activityDotOut]} />
                <View>
                <Text style={styles.activityName}>{item.title}</Text>
                <Text style={styles.activityMeta}>{formatDateTime(item.createdAt)}</Text>
                </View>
              </View>
              <Text style={item.type === 'income' ? styles.activityIn : styles.activityOut}>
                {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
              </Text>
            </View>
          ))}
        </View>

        <Pressable style={styles.logoutButton} onPress={() => router.replace('/')}>
          <Text style={styles.logoutButtonText}>Secure Log Out</Text>
        </Pressable>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    backgroundColor: BankTheme.colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: BankTheme.colors.inkSoft,
    fontSize: 16,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  screen: {
    flex: 1,
    backgroundColor: BankTheme.colors.canvas,
  },
  scroll: {
    flex: 1,
  },
  glowTop: {
    position: 'absolute',
    top: -110,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#D5A368',
    opacity: 0.18,
  },
  glowBottom: {
    position: 'absolute',
    bottom: 140,
    left: -70,
    width: 220,
    height: 220,
    borderRadius: 120,
    backgroundColor: '#1B3554',
    opacity: 0.12,
  },
  content: {
    paddingTop: 28,
    paddingHorizontal: 20,
    paddingBottom: 128,
  },
  heroPanel: {
    backgroundColor: BankTheme.colors.ink,
    borderRadius: 30,
    padding: 18,
    marginBottom: 22,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  profilePill: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: '#132947',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  profilePillText: {
    color: BankTheme.colors.surface,
    fontSize: 12,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  kicker: {
    color: BankTheme.colors.accentStrong,
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 8,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  greeting: {
    fontSize: 32,
    color: BankTheme.colors.surface,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  subtitle: {
    fontSize: 14,
    color: '#AEB6C2',
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  balanceCard: {
    borderRadius: 24,
    backgroundColor: '#10233A',
    padding: 20,
  },
  balanceLabel: {
    color: '#9FAABA',
    fontSize: 13,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-Medium', android: 'sans-serif-medium' }),
  },
  balanceAmount: {
    fontSize: 38,
    color: BankTheme.colors.surface,
    marginBottom: 4,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  balanceMeta: {
    color: '#8F9BAB',
    fontSize: 12,
    marginBottom: 18,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  balanceStatsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  balanceStatBox: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: '#17314F',
    padding: 12,
  },
  balanceStatValue: {
    color: BankTheme.colors.surface,
    fontSize: 20,
    marginBottom: 2,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  balanceStatLabel: {
    color: '#A5B3C3',
    fontSize: 11,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  balanceActions: {
    flexDirection: 'row',
    gap: 8,
  },
  pillButton: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: '#17314F',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  pillPrimary: {
    backgroundColor: BankTheme.colors.accentStrong,
    borderColor: BankTheme.colors.accentStrong,
  },
  pillText: {
    color: BankTheme.colors.surface,
    fontSize: 13,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  pillTextPrimary: {
    color: BankTheme.colors.ink,
  },
  sectionTitle: {
    color: BankTheme.colors.text,
    fontSize: 18,
    marginBottom: 12,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  tile: {
    width: '48.5%',
    backgroundColor: BankTheme.colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    padding: 16,
    marginBottom: 12,
    minHeight: 146,
  },
  tileDark: {
    backgroundColor: BankTheme.colors.ink,
    borderColor: BankTheme.colors.ink,
  },
  tileWarm: {
    backgroundColor: '#F3E3CF',
  },
  tileTag: {
    color: '#8A6C45',
    fontSize: 11,
    letterSpacing: 1.2,
    marginBottom: 20,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  tileTagLight: {
    color: '#C7D0DA',
  },
  tileTitle: {
    color: BankTheme.colors.text,
    fontSize: 20,
    marginBottom: 6,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  tileTitleLight: {
    color: BankTheme.colors.surface,
  },
  tileText: {
    color: BankTheme.colors.textMuted,
    fontSize: 13,
    lineHeight: 20,
    maxWidth: 130,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  tileTextLight: {
    color: '#AEB9C8',
  },
  activityCard: {
    backgroundColor: BankTheme.colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    padding: 14,
    marginBottom: 18,
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  activityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  activityDotIn: {
    backgroundColor: BankTheme.colors.success,
  },
  activityDotOut: {
    backgroundColor: BankTheme.colors.danger,
  },
  activityName: {
    color: BankTheme.colors.text,
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-Medium', android: 'sans-serif-medium' }),
  },
  activityMeta: {
    color: BankTheme.colors.textMuted,
    fontSize: 11,
    marginTop: 3,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  activityOut: {
    color: BankTheme.colors.danger,
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  activityIn: {
    color: BankTheme.colors.success,
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  logoutButton: {
    backgroundColor: BankTheme.colors.accentStrong,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButtonText: {
    color: BankTheme.colors.ink,
    fontSize: 16,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
});
