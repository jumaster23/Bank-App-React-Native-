import { usePathname, useRouter } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { BankTheme } from '@/constants/bank-theme';

const tabs = [
  { label: 'Home', route: '/home' },
  { label: 'Transfer', route: '/transfer' },
  { label: 'Activity', route: '/activity' },
  { label: 'Cards', route: '/cards' },
  { label: 'Profile', route: '/profile' },
] as const;

export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.navBar}>
      {tabs.map((tab) => {
        const isActive = pathname === tab.route;

        return (
          <Pressable key={tab.route} onPress={() => router.replace(tab.route)} style={[styles.navButton, isActive && styles.navButtonActive]}>
            <Text style={[styles.navItem, isActive && styles.navItemActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  navBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 18,
    borderRadius: 22,
    backgroundColor: BankTheme.colors.ink,
    borderWidth: 1,
    borderColor: '#19314B',
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.24,
    shadowRadius: 20,
    elevation: 10,
  },
  navButton: {
    minWidth: 58,
    height: 42,
    paddingHorizontal: 10,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonActive: {
    backgroundColor: '#132945',
  },
  navItem: {
    color: '#9FB1C5',
    fontSize: 11,
    letterSpacing: 0.4,
    fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
  },
  navItemActive: {
    color: BankTheme.colors.accentStrong,
  },
});
