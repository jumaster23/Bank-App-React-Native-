import { useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import {
    ActivityIndicator,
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

import { BankTheme } from '@/constants/bank-theme';

const DEMO_EMAIL = 'demo@app.com';
const DEMO_PASSWORD = '123456';

const getEmailError = (value: string) => {
    const cleanEmail = value.trim().toLowerCase();

    if (!cleanEmail) {
        return 'Enter your email to continue.';
    }

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
        return 'Use a valid email format.';
    }

    return '';
};

const getPasswordError = (value: string) => {
    if (!value) {
        return 'Enter your password.';
    }

    if (value.length < 6) {
        return 'Password must have at least 6 characters.';
    }

    return '';
};

export default function LoginScreen() {
    const router = useRouter();
    const passwordInputRef = useRef<TextInput>(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [secureText, setSecureText] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [emailTouched, setEmailTouched] = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async () => {
        const cleanEmail = email.trim().toLowerCase();
        const emailError = getEmailError(cleanEmail);
        const passwordError = getPasswordError(password);

        setEmailTouched(true);
        setPasswordTouched(true);

        if (emailError) {
            setError(emailError);
            return;
        }

        if (passwordError) {
            setError(passwordError);
            return;
        }

        setError('');
        setIsLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1100));

        if (cleanEmail !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
            setIsLoading(false);
            setError('Credenciales incorrectas. Usa demo@app.com / 123456');
            return;
        }

        setIsLoading(false);
        router.replace('/home');
    };

    const fillDemoCredentials = () => {
        setEmail(DEMO_EMAIL);
        setPassword(DEMO_PASSWORD);
        setEmailTouched(false);
        setPasswordTouched(false);
        setError('');
    };

    const handleInstantDemoAccess = async () => {
        fillDemoCredentials();
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIsLoading(false);
        router.replace('/home');
    };

    const handleForgotPassword = () => {
        Alert.alert('Demo mode', 'Use demo@app.com and 123456 to enter the banking preview.');
    };

    const emailError = emailTouched ? getEmailError(email) : '';
    const passwordError = passwordTouched ? getPasswordError(password) : '';
    const canSubmit = Boolean(email.trim() && password.trim()) && !isLoading;

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.screen}
        >
            <View style={styles.backgroundOrbTop} />
            <View style={styles.backgroundOrbBottom} />
            <View style={styles.backgroundGrid} />

            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <View style={styles.heroPanel}>
                    <View style={styles.heroTopRow}>
                        <Text style={styles.kicker}>AURORA PRIVATE</Text>
                        <View style={styles.statusBadge}>
                            <Text style={styles.statusBadgeText}>Protected session</Text>
                        </View>
                    </View>
                    <Text style={styles.title}>Access your money hub without friction.</Text>
                    <Text style={styles.subtitle}>A cleaner sign-in flow with quick demo entry, inline validation, and stronger visual hierarchy.</Text>

                    <View style={styles.heroMetrics}>
                        <View style={styles.metricPill}>
                            <Text style={styles.metricValue}>2 min</Text>
                            <Text style={styles.metricLabel}>Setup</Text>
                        </View>
                        <View style={styles.metricPill}>
                            <Text style={styles.metricValue}>Face ID</Text>
                            <Text style={styles.metricLabel}>Ready</Text>
                        </View>
                        <View style={styles.metricPill}>
                            <Text style={styles.metricValue}>Live</Text>
                            <Text style={styles.metricLabel}>Preview</Text>
                        </View>
                    </View>

                    <View style={styles.heroFooterRow}>
                        <Text style={styles.heroFootnote}>Fastest path for testing: use the demo account and jump straight into the dashboard.</Text>
                        <Pressable style={styles.instantAccessButton} onPress={handleInstantDemoAccess} disabled={isLoading}>
                            <Text style={styles.instantAccessText}>Instant demo access</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardTopRow}>
                        <View>
                            <Text style={styles.cardEyebrow}>Secure Sign In</Text>
                            <Text style={styles.cardTitle}>Welcome back</Text>
                        </View>

                        <Pressable style={styles.demoButton} onPress={fillDemoCredentials}>
                            <Text style={styles.demoButtonText}>Fill demo</Text>
                        </Pressable>
                    </View>

                    <View style={styles.trustRow}>
                        <View style={styles.trustItem}>
                            <Text style={styles.trustLabel}>Session</Text>
                            <Text style={styles.trustValue}>{rememberMe ? 'Remembered' : 'One-time'}</Text>
                        </View>
                        <View style={styles.trustDivider} />
                        <View style={styles.trustItem}>
                            <Text style={styles.trustLabel}>Mode</Text>
                            <Text style={styles.trustValue}>Demo Bank</Text>
                        </View>
                    </View>

                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType="email-address"
                        placeholder="demo@app.com"
                        placeholderTextColor="#8e9094"
                        style={styles.input}
                        value={email}
                        returnKeyType="next"
                        textContentType="emailAddress"
                        onChangeText={(value) => {
                            setEmail(value);
                            if (error) {
                                setError('');
                            }
                        }}
                        onBlur={() => setEmailTouched(true)}
                        onSubmitEditing={() => passwordInputRef.current?.focus()}
                    />
                    {!!emailError && <Text style={styles.fieldHintError}>{emailError}</Text>}

                    <Text style={styles.label}>Password</Text>
                    <View style={styles.passwordRow}>
                        <TextInput
                            ref={passwordInputRef}
                            placeholder="123456"
                            placeholderTextColor="#8e9094"
                            secureTextEntry={secureText}
                            style={[styles.input, styles.passwordInput]}
                            value={password}
                            returnKeyType="go"
                            textContentType="password"
                            onChangeText={(value) => {
                                setPassword(value);
                                if (error) {
                                    setError('');
                                }
                            }}
                            onBlur={() => setPasswordTouched(true)}
                            onSubmitEditing={() => {
                                if (canSubmit) {
                                    handleLogin().catch(() => undefined);
                                }
                            }}
                        />
                        <Pressable style={styles.toggleButton} onPress={() => setSecureText((prev) => !prev)}>
                            <Text style={styles.toggleButtonText}>{secureText ? 'Show' : 'Hide'}</Text>
                        </Pressable>
                    </View>
                    {!!passwordError && <Text style={styles.fieldHintError}>{passwordError}</Text>}

                    <View style={styles.utilityRow}>
                        <Pressable style={styles.rememberToggle} onPress={() => setRememberMe((prev) => !prev)}>
                            <View style={[styles.rememberCheckbox, rememberMe && styles.rememberCheckboxActive]}>
                                {rememberMe && <View style={styles.rememberCheckboxInner} />}
                            </View>
                            <Text style={styles.rememberText}>Remember this device</Text>
                        </Pressable>

                        <Pressable onPress={handleForgotPassword}>
                            <Text style={styles.utilityLink}>Need help?</Text>
                        </Pressable>
                    </View>

                    {!!error && <Text style={styles.errorText}>{error}</Text>}

                    <Pressable
                        style={[styles.loginButton, (!canSubmit || isLoading) && styles.loginButtonDisabled]}
                        onPress={handleLogin}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator color={BankTheme.colors.ink} />
                        ) : (
                            <Text style={styles.loginButtonText}>Enter Dashboard</Text>
                        )}
                    </Pressable>

                    <Text style={styles.demoHint}>Demo credentials: demo@app.com and 123456</Text>
                    <Text style={styles.demoHintSecondary}>The account opens a local banking preview with stored test data.</Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: BankTheme.colors.ink,
    },
    content: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingVertical: 34,
    },
    backgroundOrbTop: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 220,
        height: 220,
        borderRadius: 110,
        backgroundColor: '#9F6A34',
        opacity: 0.28,
    },
    backgroundOrbBottom: {
        position: 'absolute',
        bottom: -90,
        left: -80,
        width: 260,
        height: 260,
        borderRadius: 130,
        backgroundColor: '#163252',
        opacity: 0.65,
    },
    backgroundGrid: {
        position: 'absolute',
        top: 70,
        right: 20,
        width: 120,
        height: 120,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.06)',
    },
    heroPanel: {
        backgroundColor: 'rgba(13, 28, 45, 0.78)',
        borderRadius: 28,
        padding: 24,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    heroTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        gap: 12,
    },
    kicker: {
        color: BankTheme.colors.accentStrong,
        fontSize: 12,
        letterSpacing: 2.2,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    statusBadge: {
        borderRadius: 999,
        backgroundColor: 'rgba(240, 179, 95, 0.14)',
        borderWidth: 1,
        borderColor: 'rgba(240, 179, 95, 0.25)',
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    statusBadgeText: {
        color: BankTheme.colors.surface,
        fontSize: 11,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    title: {
        color: BankTheme.colors.surface,
        fontSize: 40,
        lineHeight: 44,
        marginBottom: 10,
        fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
    },
    subtitle: {
        color: '#B8C0CA',
        fontSize: 15,
        lineHeight: 22,
        fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
    },
    heroMetrics: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 18,
    },
    metricPill: {
        borderRadius: 18,
        backgroundColor: '#132945',
        paddingHorizontal: 14,
        paddingVertical: 12,
        minWidth: 90,
    },
    metricValue: {
        color: BankTheme.colors.surface,
        fontSize: 18,
        marginBottom: 2,
        fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
    },
    metricLabel: {
        color: '#AAB5C3',
        fontSize: 11,
        fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
    },
    heroFooterRow: {
        marginTop: 18,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.08)',
        gap: 14,
    },
    heroFootnote: {
        color: '#B8C0CA',
        fontSize: 13,
        lineHeight: 20,
        fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
    },
    instantAccessButton: {
        minHeight: 48,
        borderRadius: 16,
        backgroundColor: BankTheme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    instantAccessText: {
        color: BankTheme.colors.ink,
        fontSize: 14,
        fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
    },
    card: {
        backgroundColor: BankTheme.colors.surface,
        borderRadius: 28,
        borderWidth: 1,
        borderColor: '#E3D0B9',
        padding: 22,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.22,
        shadowRadius: 24,
        elevation: 8,
    },
    cardTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 18,
    },
    cardEyebrow: {
        color: '#8B704E',
        fontSize: 11,
        letterSpacing: 1.3,
        marginBottom: 4,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    cardTitle: {
        color: BankTheme.colors.text,
        fontSize: 28,
        fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
    },
    demoButton: {
        height: 40,
        borderRadius: 14,
        backgroundColor: '#F0E2CF',
        paddingHorizontal: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    demoButtonText: {
        color: '#634A2B',
        fontSize: 13,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    trustRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 18,
        backgroundColor: '#F7EFE3',
        borderWidth: 1,
        borderColor: '#E8D7BF',
        paddingHorizontal: 14,
        paddingVertical: 12,
        marginBottom: 18,
    },
    trustItem: {
        flex: 1,
    },
    trustDivider: {
        width: 1,
        alignSelf: 'stretch',
        backgroundColor: '#E1D1BA',
        marginHorizontal: 12,
    },
    trustLabel: {
        color: '#8B704E',
        fontSize: 11,
        marginBottom: 4,
        letterSpacing: 0.8,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    trustValue: {
        color: BankTheme.colors.text,
        fontSize: 14,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    label: {
        color: '#314154',
        marginBottom: 8,
        fontSize: 13,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    input: {
        borderWidth: 1,
        borderColor: '#D8C7B1',
        backgroundColor: '#FFFCF8',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: 14,
        color: BankTheme.colors.text,
        fontSize: 16,
    },
    passwordRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    passwordInput: {
        flex: 1,
        marginBottom: 0,
    },
    toggleButton: {
        height: 52,
        minWidth: 82,
        borderRadius: 16,
        backgroundColor: BankTheme.colors.inkSoft,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    toggleButtonText: {
        color: BankTheme.colors.surface,
        fontSize: 13,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    fieldHintError: {
        color: BankTheme.colors.danger,
        marginTop: -6,
        marginBottom: 10,
        fontSize: 12,
        fontFamily: Platform.select({ ios: 'AvenirNext-Medium', android: 'sans-serif-medium' }),
    },
    utilityRow: {
        marginTop: 14,
        marginBottom: 4,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
    },
    rememberToggle: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flexShrink: 1,
    },
    rememberCheckbox: {
        width: 22,
        height: 22,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: '#CAB392',
        backgroundColor: '#FFF4E7',
        alignItems: 'center',
        justifyContent: 'center',
    },
    rememberCheckboxActive: {
        backgroundColor: BankTheme.colors.ink,
        borderColor: BankTheme.colors.ink,
    },
    rememberCheckboxInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: BankTheme.colors.surface,
    },
    rememberText: {
        color: BankTheme.colors.text,
        fontSize: 13,
        fontFamily: Platform.select({ ios: 'AvenirNext-Medium', android: 'sans-serif-medium' }),
    },
    utilityLink: {
        color: '#6E532F',
        fontSize: 13,
        fontFamily: Platform.select({ ios: 'AvenirNext-DemiBold', android: 'sans-serif-medium' }),
    },
    errorText: {
        color: BankTheme.colors.danger,
        marginTop: 6,
        marginBottom: 6,
        fontSize: 13,
        fontFamily: Platform.select({ ios: 'AvenirNext-Medium', android: 'sans-serif-medium' }),
    },
    loginButton: {
        marginTop: 14,
        backgroundColor: BankTheme.colors.accentStrong,
        borderRadius: 18,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginButtonDisabled: {
        opacity: 0.72,
    },
    loginButtonText: {
        color: BankTheme.colors.ink,
        fontSize: 16,
        fontFamily: Platform.select({ ios: 'AvenirNext-Bold', android: 'sans-serif-black' }),
    },
    demoHint: {
        marginTop: 14,
        color: '#7B7F86',
        textAlign: 'center',
        fontSize: 12,
        fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
    },
    demoHintSecondary: {
        marginTop: 6,
        color: '#9A9EA4',
        textAlign: 'center',
        fontSize: 11,
        lineHeight: 16,
        fontFamily: Platform.select({ ios: 'AvenirNext-Regular', android: 'sans-serif' }),
    },
});