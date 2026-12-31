import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AdaptiveShell, type NavTab } from '../../components/AdaptiveShell';
import { useAuth } from '../../context/AuthContext';
import { EXAMPLE_ADMIN_TENANTS, EXAMPLE_CONSENT_AUDITS } from '../../data/sampleData';
import { colors, useResponsive } from '../../theme/tokens';
import type { AdminTenantRecord, CarrierStatus } from '../../types/servton';

const CARRIER_LABELS: Record<CarrierStatus, string> = {
  pending_submission: 'Pending Submission',
  under_review: 'Carrier Review',
  approved: 'Approved (Texting Active)',
  action_required: 'Action Required',
};

export const AdminApp: React.FC = () => {
  const { switchRole, signOut } = useAuth();
  const { isTablet, horizontalPadding } = useResponsive();
  const [activeTab, setActiveTab] = useState('overview');
  const [tenants, setTenants] = useState<AdminTenantRecord[]>(EXAMPLE_ADMIN_TENANTS);
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'dfw' | 'flagged'>('all');

  const flaggedCount = tenants.filter((t) => t.trialStatus === 'flagged_review').length;
  const pendingCarrierCount = tenants.filter((t) => t.carrierStatus !== 'approved').length;

  const tabs: NavTab[] = [
    { key: 'overview', label: 'Ops', icon: 'analytics-outline' },
    { key: 'tenants', label: 'Tenants', icon: 'business-outline', badgeCount: flaggedCount || undefined },
    { key: 'compliance', label: 'Compliance', icon: 'shield-checkmark-outline', badgeCount: pendingCarrierCount || undefined },
    { key: 'system', label: 'System', icon: 'options-outline' },
  ];

  const approveTenant = (id: string) => {
    setTenants((prev) =>
      prev.map((t) => (t.id === id ? { ...t, trialStatus: 'active', abuseScore: 0 } : t))
    );
    Alert.alert('Tenant approved', 'Trial status updated to active.');
  };

  const extendTrial = (id: string) => {
    setTenants((prev) =>
      prev.map((t) => (t.id === id ? { ...t, daysRemaining: t.daysRemaining + 7 } : t))
    );
    Alert.alert('Trial extended', 'Added 7 days to this shop trial.');
  };

  const approveCarrier = (id: string) => {
    setTenants((prev) =>
      prev.map((t) => (t.id === id ? { ...t, carrierStatus: 'approved' } : t))
    );
    Alert.alert('Carrier approved', 'Texting enabled for this registered business.');
  };

  const filteredTenants = tenants.filter((t) => {
    const matchesSearch =
      !query.trim() ||
      t.businessName.toLowerCase().includes(query.toLowerCase()) ||
      t.cityState.toLowerCase().includes(query.toLowerCase()) ||
      t.industry.toLowerCase().includes(query.toLowerCase());
    if (!matchesSearch) return false;
    if (filterMode === 'dfw') return t.isDfw;
    if (filterMode === 'flagged') return t.trialStatus === 'flagged_review';
    return true;
  });

  const titleMap: Record<string, string> = {
    overview: 'Lucid Dynamics · Operations',
    tenants: 'Tenants & 14-Day Trials',
    compliance: 'Carrier A2P & Consent Audits',
    system: 'Backoffice System & Support',
  };

  return (
    <AdaptiveShell
      title={titleMap[activeTab] || 'Admin Backoffice'}
      roleBadge="Admin Operator"
      tabs={tabs}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onToggleRole={() => switchRole('business_owner')}
      toggleRoleLabel="Owner View"
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingHorizontal: horizontalPadding },
        ]}
      >
        {/* OPS OVERVIEW */}
        {activeTab === 'overview' && (
          <View style={styles.stack}>
            <View style={styles.darkBanner}>
              <Text style={styles.bannerEyebrow}>BACKOFFICE CONSOLE · EXAMPLE DATA</Text>
              <Text style={styles.bannerTitle}>Lucid Dynamics Inc Operations</Text>
              <Text style={styles.bannerSub}>
                Monitor Dallas–Fort Worth trial sign-ups, anti-abuse flags, carrier texting
                approvals, and immutable consent logs.
              </Text>
            </View>

            <View style={[styles.kpiGrid, isTablet && styles.kpiGridTablet]}>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiValue}>{tenants.length}</Text>
                <Text style={styles.kpiLabel}>Total Shops</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={[styles.kpiValue, { color: colors.success }]}>
                  {tenants.filter((t) => t.isDfw).length}
                </Text>
                <Text style={styles.kpiLabel}>DFW Launch Shops</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={[styles.kpiValue, { color: colors.warning }]}>
                  {pendingCarrierCount}
                </Text>
                <Text style={styles.kpiLabel}>Carrier Review Queue</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={[styles.kpiValue, { color: colors.coralCta }]}>
                  {flaggedCount}
                </Text>
                <Text style={styles.kpiLabel}>Flagged Trials</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Operator Quick Actions</Text>
              <View style={styles.btnRow}>
                <Pressable onPress={() => setActiveTab('tenants')} style={styles.petrolBtn}>
                  <Text style={styles.petrolBtnText}>Review Flagged Trials ({flaggedCount})</Text>
                </Pressable>
                <Pressable onPress={() => setActiveTab('compliance')} style={styles.coralBtn}>
                  <Text style={styles.coralBtnText}>
                    Carrier A2P Queue ({pendingCarrierCount})
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}

        {/* TENANTS & TRIALS */}
        {activeTab === 'tenants' && (
          <View style={styles.stack}>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search business, trade or DFW city..."
              placeholderTextColor={colors.inkMuted}
              style={styles.searchInput}
            />

            <View style={styles.btnRow}>
              {(
                [
                  { id: 'all', label: 'All Tenants' },
                  { id: 'dfw', label: 'DFW Launch' },
                  { id: 'flagged', label: `Flagged (${flaggedCount})` },
                ] as const
              ).map((f) => (
                <Pressable
                  key={f.id}
                  onPress={() => setFilterMode(f.id)}
                  style={[
                    styles.filterChip,
                    filterMode === f.id && styles.filterChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      filterMode === f.id && styles.filterChipTextActive,
                    ]}
                  >
                    {f.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={[styles.cardGrid, isTablet && styles.cardGridTablet]}>
              {filteredTenants.map((tenant) => (
                <View
                  key={tenant.id}
                  style={[styles.card, isTablet && styles.halfCard]}
                >
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{tenant.businessName}</Text>
                    <View
                      style={[
                        styles.statusPill,
                        tenant.trialStatus === 'flagged_review'
                          ? styles.statusFlagged
                          : styles.statusOk,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          tenant.trialStatus === 'flagged_review'
                            ? styles.statusTextFlagged
                            : styles.statusTextOk,
                        ]}
                      >
                        {tenant.trialStatus}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.cardSub}>
                    {tenant.ownerName} · {tenant.industry} · {tenant.cityState}
                  </Text>
                  <Text style={styles.metaText}>
                    Plan: {tenant.plan.toUpperCase()} · Trial days: {tenant.daysRemaining} ·
                    Website add-on: {tenant.websiteAddon ? 'Yes' : 'No'} · Risk score: {tenant.abuseScore}
                  </Text>

                  <View style={styles.btnRow}>
                    {tenant.trialStatus === 'flagged_review' ? (
                      <Pressable
                        onPress={() => approveTenant(tenant.id)}
                        style={styles.coralBtn}
                      >
                        <Text style={styles.coralBtnText}>Approve Trial</Text>
                      </Pressable>
                    ) : null}
                    <Pressable
                      onPress={() => extendTrial(tenant.id)}
                      style={styles.petrolBtn}
                    >
                      <Text style={styles.petrolBtnText}>+7 Days Trial</Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* CARRIER A2P & COMPLIANCE AUDITS */}
        {activeTab === 'compliance' && (
          <View style={styles.stack}>
            <Text style={styles.sectionHeading}>Carrier Texting Registration Queue</Text>
            {tenants.map((tenant) => (
              <View key={tenant.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.cardTitle}>{tenant.businessName}</Text>
                  <Text style={styles.metaText}>{CARRIER_LABELS[tenant.carrierStatus]}</Text>
                </View>
                <Text style={styles.cardSub}>
                  {tenant.cityState} · {tenant.email}
                </Text>
                {tenant.carrierStatus !== 'approved' ? (
                  <Pressable
                    onPress={() => approveCarrier(tenant.id)}
                    style={styles.coralBtn}
                  >
                    <Text style={styles.coralBtnText}>Mark Carrier Approved</Text>
                  </Pressable>
                ) : (
                  <Text style={styles.approvedText}>✓ Approved for texting</Text>
                )}
              </View>
            ))}

            <Text style={styles.sectionHeading}>Immutable Consent Log (Example)</Text>
            {EXAMPLE_CONSENT_AUDITS.map((audit) => (
              <View key={audit.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.cardTitle}>{audit.businessName}</Text>
                  <Text
                    style={[
                      styles.metaText,
                      { color: audit.granted ? colors.success : colors.inkMuted },
                    ]}
                  >
                    {audit.granted ? 'GRANTED' : 'NOT OPTED IN'}
                  </Text>
                </View>
                <Text style={styles.cardSub}>
                  Type: {audit.consentType} · Policy v{audit.policyVersion}
                </Text>
                <Text style={styles.metaText}>
                  {audit.timestamp} · IP: {audit.ipMasked}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* SYSTEM & SUPPORT */}
        {activeTab === 'system' && (
          <View style={styles.stack}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Connected Infrastructure</Text>
              <View style={styles.infoRow}>
                <Ionicons name="server-outline" size={18} color={colors.petrol} />
                <Text style={styles.cardSub}>Supabase Production: lfvhnhcvnbduzzsntsje</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="globe-outline" size={18} color={colors.petrol} />
                <Text style={styles.cardSub}>Website & API: https://www.servton.com</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="mail-outline" size={18} color={colors.petrol} />
                <Text style={styles.cardSub}>
                  Support: support@servton.com · Privacy: privacy@servton.com
                </Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Operator Session</Text>
              <Pressable onPress={() => void signOut()} style={styles.petrolBtn}>
                <Text style={styles.petrolBtnText}>Sign Out of Backoffice</Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>
    </AdaptiveShell>
  );
};

const styles = StyleSheet.create({
  scrollBody: {
    paddingVertical: 18,
    paddingBottom: 40,
  },
  stack: {
    gap: 14,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  darkBanner: {
    backgroundColor: colors.petrolDeep,
    borderRadius: 18,
    padding: 20,
    gap: 6,
  },
  bannerEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.coralTextDark,
    letterSpacing: 0.8,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
  },
  bannerSub: {
    fontSize: 14,
    color: '#D4E8EE',
    lineHeight: 20,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  kpiGridTablet: {
    flexWrap: 'nowrap',
  },
  kpiCard: {
    flexBasis: '48%',
    flexGrow: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 16,
  },
  kpiValue: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.petrolDeep,
  },
  kpiLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.inkMuted,
    marginTop: 2,
  },
  searchInput: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.petrolDeep,
  },
  filterChip: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  filterChipActive: {
    backgroundColor: colors.petrol,
    borderColor: colors.petrol,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.inkBody,
  },
  filterChipTextActive: {
    color: colors.white,
  },
  cardGrid: {
    gap: 12,
  },
  cardGridTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  halfCard: {
    width: '48.8%',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.petrolDeep,
  },
  cardSub: {
    fontSize: 14,
    color: colors.inkBody,
    lineHeight: 20,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.inkMuted,
  },
  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusFlagged: {
    backgroundColor: colors.coralSoftBg,
  },
  statusOk: {
    backgroundColor: colors.successSoft,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  statusTextFlagged: {
    color: colors.coralTextLight,
  },
  statusTextOk: {
    color: colors.success,
  },
  btnRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  coralBtn: {
    backgroundColor: colors.coralCta,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  coralBtnText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  petrolBtn: {
    backgroundColor: colors.petrol,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  petrolBtnText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.petrolDeep,
    marginTop: 6,
  },
  approvedText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.success,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
