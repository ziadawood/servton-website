import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ServtonMark } from '../components/ServtonMark';
import { useAuth } from '../context/AuthContext';
import { colors, useResponsive } from '../theme/tokens';
import type { AppRole } from '../types/servton';

export const LoginScreen: React.FC = () => {
  const { signInWithPassword, enterPreviewMode, loading, error } = useAuth();
  const { isTablet } = useResponsive();
  const [role, setRole] = useState<AppRole>('business_owner');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    void signInWithPassword(email, password, role);
  };

  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            isTablet && styles.scrollContentTablet,
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.card, isTablet && styles.cardTablet]}>
            <View style={styles.brandHeader}>
              <ServtonMark
                size={44}
                variant="light"
                subtitle="iOS · iPad · Android"
              />
              <Text style={styles.tagline}>
                Missed-call answering, lead board, quotes and backoffice operations.
              </Text>
            </View>

            <View style={styles.formBody}>
              <Text style={styles.sectionLabel}>Choose Portal</Text>
              <View style={styles.roleTabs}>
                <Pressable
                  onPress={() => setRole('business_owner')}
                  style={[
                    styles.roleBtn,
                    role === 'business_owner' && styles.roleBtnActive,
                  ]}
                >
                  <Ionicons
                    name="construct-outline"
                    size={18}
                    color={role === 'business_owner' ? colors.white : colors.petrol}
                  />
                  <Text
                    style={[
                      styles.roleBtnText,
                      role === 'business_owner' && styles.roleBtnTextActive,
                    ]}
                  >
                    Business Owner
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => setRole('admin_operator')}
                  style={[
                    styles.roleBtn,
                    role === 'admin_operator' && styles.roleBtnActive,
                  ]}
                >
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={18}
                    color={role === 'admin_operator' ? colors.white : colors.petrol}
                  />
                  <Text
                    style={[
                      styles.roleBtnText,
                      role === 'admin_operator' && styles.roleBtnTextActive,
                    ]}
                  >
                    Admin Operator
                  </Text>
                </Pressable>
              </View>

              {error ? (
                <View style={styles.errorBox}>
                  <Ionicons name="alert-circle" size={18} color={colors.coralTextLight} />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <Text style={styles.inputLabel}>Work Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@yourbusiness.com"
                placeholderTextColor={colors.inkMuted}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.passwordWrap}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={colors.inkMuted}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  style={styles.passwordInput}
                />
                <Pressable
                  onPress={() => setShowPassword((v) => !v)}
                  style={styles.eyeBtn}
                  accessibilityLabel="Toggle password visibility"
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={colors.inkMuted}
                  />
                </Pressable>
              </View>

              <Pressable
                onPress={handleLogin}
                disabled={loading}
                style={[styles.primaryBtn, loading && styles.disabledBtn]}
              >
                {loading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.primaryBtnText}>
                    Sign In to {role === 'admin_operator' ? 'Admin Backoffice' : 'Servton'}
                  </Text>
                )}
              </Pressable>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Interactive Preview (Example Data)</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.previewRow}>
                <Pressable
                  onPress={() => enterPreviewMode('business_owner')}
                  style={styles.secondaryBtn}
                >
                  <Text style={styles.secondaryBtnText}>Preview Owner App</Text>
                </Pressable>
                <Pressable
                  onPress={() => enterPreviewMode('admin_operator')}
                  style={styles.secondaryBtn}
                >
                  <Text style={styles.secondaryBtnText}>Preview Admin Console</Text>
                </Pressable>
              </View>

              <Text style={styles.legalNote}>
                Need an account? Start a 14-day free trial at{' '}
                <Text
                  style={styles.linkText}
                  onPress={() => void Linking.openURL('https://www.servton.com')}
                >
                  www.servton.com
                </Text>
                .{'\n'}
                <Text
                  style={styles.linkText}
                  onPress={() => void Linking.openURL('https://www.servton.com/terms')}
                >
                  Terms
                </Text>
                {' · '}
                <Text
                  style={styles.linkText}
                  onPress={() => void Linking.openURL('https://www.servton.com/privacy')}
                >
                  Privacy Policy
                </Text>
                {' · '}
                <Text
                  style={styles.linkText}
                  onPress={() => void Linking.openURL('https://www.servton.com/sms-terms')}
                >
                  SMS Terms
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.petrolDeep,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  scrollContentTablet: {
    alignItems: 'center',
    padding: 36,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    overflow: 'hidden',
    width: '100%',
  },
  cardTablet: {
    maxWidth: 520,
  },
  brandHeader: {
    backgroundColor: colors.petrol,
    padding: 24,
    gap: 12,
  },
  tagline: {
    color: '#EAF4F7',
    fontSize: 15,
    lineHeight: 22,
  },
  formBody: {
    padding: 24,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  roleTabs: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  roleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.mistBg,
  },
  roleBtnActive: {
    backgroundColor: colors.petrol,
    borderColor: colors.petrol,
  },
  roleBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.petrolDeep,
  },
  roleBtnTextActive: {
    color: colors.white,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: colors.coralSoftBg,
    borderWidth: 1,
    borderColor: colors.coralCta,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  errorText: {
    flex: 1,
    color: colors.coralTextLight,
    fontSize: 14,
    fontWeight: '600',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.petrolDeep,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.petrolDeep,
    backgroundColor: colors.white,
    marginBottom: 14,
  },
  passwordWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    marginBottom: 18,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.petrolDeep,
  },
  eyeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  primaryBtn: {
    backgroundColor: colors.coralCta,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledBtn: {
    opacity: 0.65,
  },
  primaryBtnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.inkMuted,
  },
  previewRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.petrol,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.petrol,
    textAlign: 'center',
  },
  legalNote: {
    fontSize: 12,
    color: colors.inkMuted,
    textAlign: 'center',
    lineHeight: 19,
  },
  linkText: {
    color: colors.coralTextLight,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
