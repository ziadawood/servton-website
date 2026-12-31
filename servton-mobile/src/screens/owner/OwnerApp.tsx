import React, { useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AdaptiveShell, type NavTab } from '../../components/AdaptiveShell';
import { useAuth } from '../../context/AuthContext';
import { EXAMPLE_LEADS, EXAMPLE_QUOTES, EXAMPLE_THREADS } from '../../data/sampleData';
import { colors, useResponsive } from '../../theme/tokens';
import type { LeadItem, LeadStage, QuoteDraft } from '../../types/servton';

const STAGE_ORDER: LeadStage[] = ['new', 'quoted', 'scheduled', 'paid'];

const STAGE_LABELS: Record<LeadStage, string> = {
  new: 'New',
  quoted: 'Quoted',
  scheduled: 'Scheduled',
  paid: 'Paid',
};

export const OwnerApp: React.FC = () => {
  const { user, switchRole, signOut } = useAuth();
  const { isTablet, horizontalPadding } = useResponsive();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [leads, setLeads] = useState<LeadItem[]>(EXAMPLE_LEADS);
  const [selectedStage, setSelectedStage] = useState<LeadStage | 'all'>('all');
  const [selectedThreadId, setSelectedThreadId] = useState<string>(EXAMPLE_THREADS[0].id);
  const [quotes, setQuotes] = useState<QuoteDraft[]>(EXAMPLE_QUOTES);

  const urgentCount = leads.filter((l) => l.urgent && l.stage === 'new').length;

  const tabs: NavTab[] = [
    { key: 'dashboard', label: 'Home', icon: 'home-outline' },
    { key: 'board', label: 'Lead Board', icon: 'grid-outline', badgeCount: urgentCount || undefined },
    { key: 'inbox', label: 'Inbox', icon: 'chatbubbles-outline' },
    { key: 'quotes', label: 'Quotes', icon: 'document-text-outline' },
    { key: 'settings', label: 'Settings', icon: 'settings-outline' },
  ];

  const advanceLeadStage = (id: string) => {
    setLeads((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextIdx = (STAGE_ORDER.indexOf(item.stage) + 1) % STAGE_ORDER.length;
        return { ...item, stage: STAGE_ORDER[nextIdx] };
      })
    );
  };

  const markQuoteSent = (id: string) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status: 'Sent' } : q))
    );
  };

  const sendReviewEmail = (id: string) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, reviewEmailSent: true } : q))
    );
    Alert.alert(
      'Review email queued',
      'Your Google review link is sent by email to every customer after the job.'
    );
  };

  const requestAccountDeletion = () => {
    Alert.alert(
      'Delete Account',
      'To delete your Lucid Dynamics Inc / Servton account and data, email privacy@servton.com from your registered address. We process requests within 45 days (with a 30-day export window).',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Email privacy@servton.com',
          style: 'destructive',
          onPress: () =>
            void Linking.openURL(
              'mailto:privacy@servton.com?subject=Servton%20Account%20Deletion%20Request'
            ),
        },
      ]
    );
  };

  const filteredLeads =
    selectedStage === 'all' ? leads : leads.filter((l) => l.stage === selectedStage);

  const activeThread =
    EXAMPLE_THREADS.find((t) => t.id === selectedThreadId) || EXAMPLE_THREADS[0];

  const titleMap: Record<string, string> = {
    dashboard: user?.businessName || 'Servton Home',
    board: 'Lead Board',
    inbox: 'AI Dispatcher & Messages',
    quotes: 'Quotes & Stripe Payments',
    settings: 'Business Profile & Settings',
  };

  return (
    <AdaptiveShell
      title={titleMap[activeTab] || 'Servton'}
      roleBadge="Business Owner"
      tabs={tabs}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onToggleRole={() => switchRole('admin_operator')}
      toggleRoleLabel="Admin View"
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingHorizontal: horizontalPadding },
        ]}
      >
        {/* HOME DASHBOARD */}
        {activeTab === 'dashboard' && (
          <View style={styles.stack}>
            <View style={styles.heroCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.heroEyebrow}>EXAMPLE WORKSPACE</Text>
                <View style={styles.planPill}>
                  <Text style={styles.planPillText}>
                    {user?.plan === 'pro' ? 'Pro · $119/mo' : 'Starter · $45/mo'}
                  </Text>
                </View>
              </View>
              <Text style={styles.heroTitle}>{user?.businessName}</Text>
              <Text style={styles.heroSub}>
                {user?.industry} · {user?.serviceCity}, {user?.serviceState}
                {user?.trialDaysRemaining
                  ? ` · ${user.trialDaysRemaining} days left in free trial`
                  : ''}
              </Text>
            </View>

            {/* Carrier Registration Banner (W-28 compliance) */}
            <View style={styles.noticeCard}>
              <Ionicons name="information-circle" size={22} color={colors.petrol} />
              <View style={styles.flex}>
                <Text style={styles.noticeTitle}>Texting Carrier Approval Status</Text>
                <Text style={styles.noticeText}>
                  Status: Under review. Texting starts after mobile carriers approve your business,
                  which can take several weeks. Call answering and app alerts work right away.
                </Text>
              </View>
            </View>

            {/* KPI Grid */}
            <View style={[styles.kpiGrid, isTablet && styles.kpiGridTablet]}>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiValue}>
                  {leads.filter((l) => l.stage === 'new').length}
                </Text>
                <Text style={styles.kpiLabel}>New Leads</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={[styles.kpiValue, { color: colors.coralCta }]}>
                  {urgentCount}
                </Text>
                <Text style={styles.kpiLabel}>Urgent Alerts</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiValue}>
                  {quotes.filter((q) => q.status === 'Draft (Review)').length}
                </Text>
                <Text style={styles.kpiLabel}>Draft Quotes</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={[styles.kpiValue, { color: colors.success }]}>
                  {leads.filter((l) => l.stage === 'paid').length}
                </Text>
                <Text style={styles.kpiLabel}>Paid Jobs</Text>
              </View>
            </View>

            {/* Urgent Repeating Alert Card */}
            {urgentCount > 0 && (
              <View style={styles.urgentCard}>
                <View style={styles.rowBetween}>
                  <Text style={styles.urgentTag}>URGENT LEAD · REPEATING ALERT</Text>
                  <Text style={styles.urgentMeta}>Example</Text>
                </View>
                <Text style={styles.urgentTitle}>
                  James (Example) — Kitchen pipe split
                </Text>
                <Text style={styles.urgentSub}>
                  AI Dispatcher took details on the call. Caller agreed to text updates.
                </Text>
                <View style={styles.btnRow}>
                  <Pressable
                    onPress={() => setActiveTab('inbox')}
                    style={styles.coralBtn}
                  >
                    <Text style={styles.coralBtnText}>Read Call Transcript</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setActiveTab('board')}
                    style={styles.outlineBtn}
                  >
                    <Text style={styles.outlineBtnText}>Open Lead Board</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </View>
        )}

        {/* LEAD BOARD */}
        {activeTab === 'board' && (
          <View style={styles.stack}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterBar}>
              {(['all', 'new', 'quoted', 'scheduled', 'paid'] as const).map((st) => (
                <Pressable
                  key={st}
                  onPress={() => setSelectedStage(st)}
                  style={[
                    styles.filterChip,
                    selectedStage === st && styles.filterChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      selectedStage === st && styles.filterChipTextActive,
                    ]}
                  >
                    {st === 'all' ? `All (${leads.length})` : STAGE_LABELS[st]}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <View style={[styles.cardGrid, isTablet && styles.cardGridTablet]}>
              {filteredLeads.map((lead) => (
                <View
                  key={lead.id}
                  style={[styles.card, isTablet && styles.halfCard]}
                >
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{lead.callerName}</Text>
                    <View style={styles.stagePill}>
                      <Text style={styles.stagePillText}>{STAGE_LABELS[lead.stage]}</Text>
                    </View>
                  </View>
                  <Text style={styles.cardSub}>{lead.issueSummary}</Text>
                  <View style={styles.metaRow}>
                    {lead.urgent ? (
                      <View style={styles.urgentBadge}>
                        <Text style={styles.urgentBadgeText}>Urgent</Text>
                      </View>
                    ) : null}
                    <View style={styles.consentBadge}>
                      <Text style={styles.consentBadgeText}>
                        {lead.textConsent === 'agreed'
                          ? 'Text agreed'
                          : lead.textConsent === 'opted_out'
                          ? 'STOP (Opted out)'
                          : 'Call / email only'}
                      </Text>
                    </View>
                    <Text style={styles.metaText}>{lead.source}</Text>
                  </View>
                  <Text style={styles.noteText}>{lead.notes}</Text>
                  <Pressable
                    onPress={() => advanceLeadStage(lead.id)}
                    style={styles.petrolBtn}
                  >
                    <Text style={styles.petrolBtnText}>
                      Move to {STAGE_LABELS[STAGE_ORDER[(STAGE_ORDER.indexOf(lead.stage) + 1) % STAGE_ORDER.length]]} →
                    </Text>
                  </Pressable>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* INBOX / AI DISPATCHER TRANSCRIPTS */}
        {activeTab === 'inbox' && (
          <View style={[styles.stack, isTablet && styles.splitRow]}>
            <View style={[styles.stack, isTablet && styles.splitLeft]}>
              {EXAMPLE_THREADS.map((thread) => {
                const active = thread.id === activeThread.id;
                return (
                  <Pressable
                    key={thread.id}
                    onPress={() => setSelectedThreadId(thread.id)}
                    style={[styles.card, active && styles.activeCardBorder]}
                  >
                    <View style={styles.rowBetween}>
                      <Text style={styles.cardTitle}>{thread.callerName}</Text>
                      <Text style={styles.metaText}>{thread.updatedAt}</Text>
                    </View>
                    <Text style={styles.channelLabel}>{thread.channel}</Text>
                    <Text style={styles.cardSub}>{thread.preview}</Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={[styles.card, isTablet && styles.splitRight]}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardTitle}>{activeThread.callerName}</Text>
                <View style={styles.stagePill}>
                  <Text style={styles.stagePillText}>Example</Text>
                </View>
              </View>
              <Text style={styles.metaText}>
                {activeThread.channel} · AI Dispatcher takes details and asks permission before texting.
              </Text>
              <View style={styles.transcriptList}>
                {activeThread.lines.map((line, i) => (
                  <View
                    key={`${activeThread.id}-${i}`}
                    style={[
                      styles.bubble,
                      line.speaker === 'Caller' ? styles.bubbleCaller : styles.bubbleDispatcher,
                    ]}
                  >
                    <Text style={styles.bubbleSpeaker}>
                      {line.speaker} · {line.timestamp}
                    </Text>
                    <Text
                      style={[
                        styles.bubbleText,
                        line.speaker !== 'Caller' && styles.bubbleTextLight,
                      ]}
                    >
                      {line.text}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* QUOTES & STRIPE PAYMENTS */}
        {activeTab === 'quotes' && (
          <View style={styles.stack}>
            <View style={styles.noticeCard}>
              <Ionicons name="card-outline" size={22} color={colors.petrol} />
              <View style={styles.flex}>
                <Text style={styles.noticeTitle}>Stripe Direct Payments</Text>
                <Text style={styles.noticeText}>
                  Check every draft quote before sending. Stripe&apos;s standard fees apply:
                  2.9% + $0.30 for cards. Servton adds no markup.
                </Text>
              </View>
            </View>

            {quotes.map((q) => (
              <View key={q.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.cardTitle}>{q.customerName}</Text>
                  <Text style={styles.priceText}>${q.amountUsd}</Text>
                </View>
                <Text style={styles.cardSub}>{q.jobTitle}</Text>
                <Text style={styles.metaText}>
                  {q.status} · {q.createdAt}
                </Text>

                <View style={styles.btnRow}>
                  {q.status === 'Draft (Review)' ? (
                    <Pressable
                      onPress={() => markQuoteSent(q.id)}
                      style={styles.coralBtn}
                    >
                      <Text style={styles.coralBtnText}>Approve & Send Quote</Text>
                    </Pressable>
                  ) : null}
                  {q.status === 'Paid via Stripe' && !q.reviewEmailSent ? (
                    <Pressable
                      onPress={() => sendReviewEmail(q.id)}
                      style={styles.petrolBtn}
                    >
                      <Text style={styles.petrolBtnText}>Send Google Review Email</Text>
                    </Pressable>
                  ) : null}
                  {q.reviewEmailSent ? (
                    <Text style={styles.successNote}>✓ Google review link sent by email</Text>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* SETTINGS & LEGAL / ACCOUNT DELETION */}
        {activeTab === 'settings' && (
          <View style={styles.stack}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Business Card Details</Text>
              <Text style={styles.cardSub}>
                License, insurance, years in business and Google rating shown on one simple card,
                marked &quot;As stated by the business owner&quot;.
              </Text>
              <Text style={styles.metaText}>Servton Number: {user?.servtonNumber}</Text>
              <Text style={styles.metaText}>
                Plan: {user?.plan === 'pro' ? 'Pro ($119 a month)' : 'Starter ($45 a month)'}
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Legal & Support</Text>
              <Text style={styles.cardSub}>
                Lucid Dynamics Inc · 15950 N Dallas Pkwy, Ste 401, Dallas, TX 75248
              </Text>
              <View style={styles.linkList}>
                {[
                  { label: 'Privacy Policy', url: 'https://www.servton.com/privacy' },
                  { label: 'SMS Terms', url: 'https://www.servton.com/sms-terms' },
                  { label: 'Terms and Conditions', url: 'https://www.servton.com/terms' },
                  { label: 'Acceptable Use Policy', url: 'https://www.servton.com/acceptable-use' },
                ].map((item) => (
                  <Pressable
                    key={item.url}
                    onPress={() => void Linking.openURL(item.url)}
                    style={styles.linkRow}
                  >
                    <Text style={styles.linkRowText}>{item.label}</Text>
                    <Ionicons name="open-outline" size={18} color={colors.coralTextLight} />
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Account Controls</Text>
              <View style={styles.btnRow}>
                <Pressable onPress={() => void signOut()} style={styles.petrolBtn}>
                  <Text style={styles.petrolBtnText}>Sign Out</Text>
                </Pressable>
                <Pressable onPress={requestAccountDeletion} style={styles.dangerBtn}>
                  <Text style={styles.dangerBtnText}>Request Account Deletion</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </AdaptiveShell>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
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
  heroCard: {
    backgroundColor: colors.petrolDeep,
    borderRadius: 18,
    padding: 20,
    gap: 6,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.coralTextDark,
    letterSpacing: 0.8,
  },
  planPill: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  planPillText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
  },
  heroSub: {
    fontSize: 14,
    color: '#D4E8EE',
  },
  noticeCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.infoSoft,
    borderWidth: 1,
    borderColor: '#C7DFE6',
    borderRadius: 14,
    padding: 14,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.petrolDeep,
    marginBottom: 2,
  },
  noticeText: {
    fontSize: 13,
    color: colors.inkBody,
    lineHeight: 19,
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
  urgentCard: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.coralCta,
    borderRadius: 16,
    padding: 18,
    gap: 8,
  },
  urgentTag: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.coralTextLight,
    letterSpacing: 0.7,
  },
  urgentMeta: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.inkMuted,
  },
  urgentTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.petrolDeep,
  },
  urgentSub: {
    fontSize: 14,
    color: colors.inkBody,
    lineHeight: 20,
  },
  filterBar: {
    flexGrow: 0,
  },
  filterChip: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    marginRight: 8,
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
  activeCardBorder: {
    borderColor: colors.coralCta,
    borderWidth: 2,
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
  stagePill: {
    backgroundColor: colors.infoSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  stagePillText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.petrol,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  urgentBadge: {
    backgroundColor: colors.coralSoftBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  urgentBadgeText: {
    color: colors.coralTextLight,
    fontSize: 12,
    fontWeight: '800',
  },
  consentBadge: {
    backgroundColor: colors.successSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  consentBadgeText: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '700',
  },
  metaText: {
    fontSize: 12,
    color: colors.inkMuted,
    fontWeight: '600',
  },
  noteText: {
    fontSize: 13,
    color: colors.inkMuted,
    lineHeight: 19,
  },
  btnRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  coralBtn: {
    backgroundColor: colors.coralCta,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
  },
  coralBtnText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
  petrolBtn: {
    backgroundColor: colors.petrol,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  petrolBtnText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: colors.petrol,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  outlineBtnText: {
    color: colors.petrol,
    fontSize: 14,
    fontWeight: '700',
  },
  dangerBtn: {
    borderWidth: 1.5,
    borderColor: colors.coralCta,
    backgroundColor: colors.coralSoftBg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  dangerBtnText: {
    color: colors.coralTextLight,
    fontSize: 14,
    fontWeight: '700',
  },
  splitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  splitLeft: {
    width: '38%',
  },
  splitRight: {
    flex: 1,
  },
  channelLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.coralTextLight,
  },
  transcriptList: {
    gap: 10,
    marginTop: 8,
  },
  bubble: {
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  bubbleDispatcher: {
    backgroundColor: colors.petrolDeep,
  },
  bubbleCaller: {
    backgroundColor: colors.mistBg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bubbleSpeaker: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.coralTextDark,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.inkPrimary,
  },
  bubbleTextLight: {
    color: colors.white,
  },
  priceText: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.petrolDeep,
  },
  successNote: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.success,
  },
  linkList: {
    marginTop: 4,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.mistBg,
  },
  linkRowText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.petrolDeep,
  },
});
