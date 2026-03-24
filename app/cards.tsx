import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BottomNav } from '@/components/bottom-nav';
import { BankTheme } from '@/constants/bank-theme';

export default function CardsScreen() {
  const router = useRouter();
  const [isFrozen, setIsFrozen] = useState(false);
  const [showCvv, setShowCvv] = useState(false);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>CARD CONTROL</Text>
        <Text style={styles.title}>Your premium debit card.</Text>
        <Text style={styles.subtitle}>Manage your card instantly with a clean control surface.</Text>

        <View style={[styles.cardVisual, isFrozen && styles.cardFrozen]}>
          <Text style={styles.cardBrand}>AURORA PRIVATE</Text>
          <Text style={styles.cardType}>VISA SIGNATURE</Text>
          <Text style={styles.cardNumber}>4242  1188  5600  9012</Text>

          <View style={styles.cardBottomRow}>
            <View>
              <Text style={styles.cardMetaLabel}>Card Holder</Text>
              <Text style={styles.cardMetaValue}>DEMO USER</Text>
            </View>
            <View>
              <Text style={styles.cardMetaLabel}>CVV</Text>
              <Text style={styles.cardMetaValue}>{showCvv ? '482' : '•••'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.panel}>
          <Pressable style={styles.primaryButton} onPress={() => setIsFrozen((prev) => !prev)}>
            <Text style={styles.primaryButtonText}>{isFrozen ? 'Unfreeze Card' : 'Freeze Card'}</Text>
          </Pressable>

          <Pressable style={styles.secondaryButton} onPress={() => setShowCvv((prev) => !prev)}>
            <Text style={styles.secondaryButtonText}>{showCvv ? 'Hide CVV' : 'Reveal CVV'}</Text>
          </Pressable>

          <Pressable style={styles.linkButton} onPress={() => router.push('/transfer')}>
            <Text style={styles.linkButtonText}>Use this card to fund a transfer</Text>
          </Pressable>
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
  cardVisual: {
    borderRadius: 28,
    backgroundColor: BankTheme.colors.ink,
    padding: 22,
    minHeight: 220,
    marginBottom: 18,
    justifyContent: 'space-between',
  },
  cardFrozen: {
    opacity: 0.72,
  },
  cardBrand: {
    color: BankTheme.colors.accentStrong,
    fontSize: 14,
    letterSpacing: 1.8,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  cardType: {
    color: '#A6B1BF',
    fontSize: 12,
    alignSelf: 'flex-end',
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  cardNumber: {
    color: BankTheme.colors.surface,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 1,
    fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardMetaLabel: {
    color: '#94A5B5',
    fontSize: 11,
    marginBottom: 4,
    fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
  },
  cardMetaValue: {
    color: BankTheme.colors.surface,
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  panel: {
    borderRadius: 24,
    backgroundColor: BankTheme.colors.surface,
    borderWidth: 1,
    borderColor: BankTheme.colors.line,
    padding: 18,
  },
  primaryButton: {
    height: 54,
    borderRadius: 18,
    backgroundColor: BankTheme.colors.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primaryButtonText: {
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
    marginTop: 14,
    alignItems: 'center',
  },
  linkButtonText: {
    color: BankTheme.colors.inkSoft,
    textDecorationLine: 'underline',
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'AvenirNext-Medium', android: 'sans-serif-medium' }),
  },
});
