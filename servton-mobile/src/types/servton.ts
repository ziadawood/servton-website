export type AppRole = 'business_owner' | 'admin_operator';

export type LeadStage = 'new' | 'quoted' | 'scheduled' | 'paid';

export type TextConsentStatus = 'agreed' | 'call_only' | 'opted_out';

export type CarrierStatus = 'pending_submission' | 'under_review' | 'approved' | 'action_required';

export interface AppUser {
  id: string;
  email: string;
  fullName: string;
  role: AppRole;
  businessName: string;
  industry: string;
  serviceCity: string;
  serviceState: string;
  plan: 'starter' | 'pro';
  trialDaysRemaining: number;
  servtonNumber: string;
  carrierStatus: CarrierStatus;
}

export interface LeadItem {
  id: string;
  callerName: string;
  callerPhone: string;
  issueSummary: string;
  stage: LeadStage;
  urgent: boolean;
  textConsent: TextConsentStatus;
  source: 'Missed call' | 'Voicemail' | 'WhatsApp' | 'Web form';
  createdAtLabel: string;
  notes: string;
  photoCount: number;
  quoteAmountUsd?: number;
}

export interface TranscriptLine {
  speaker: 'AI Dispatcher' | 'Caller' | 'Owner';
  text: string;
  timestamp: string;
}

export interface ConversationThread {
  id: string;
  leadId: string;
  callerName: string;
  channel: 'AI Dispatcher Call' | 'Text' | 'WhatsApp';
  textConsent: TextConsentStatus;
  urgent: boolean;
  preview: string;
  updatedAt: string;
  lines: TranscriptLine[];
}

export interface QuoteDraft {
  id: string;
  customerName: string;
  jobTitle: string;
  amountUsd: number;
  status: 'Draft (Review)' | 'Sent' | 'Paid via Stripe';
  reviewEmailSent: boolean;
  createdAt: string;
}

export interface AdminTenantRecord {
  id: string;
  businessName: string;
  ownerName: string;
  email: string;
  industry: string;
  cityState: string;
  isDfw: boolean;
  plan: 'starter' | 'pro';
  trialStatus: 'active' | 'flagged_review' | 'paid' | 'paused';
  daysRemaining: number;
  carrierStatus: CarrierStatus;
  websiteAddon: boolean;
  abuseScore: number;
}

export interface ConsentAuditRecord {
  id: string;
  businessName: string;
  consentType: 'terms_and_privacy' | 'account_text_alerts' | 'marketing_email';
  granted: boolean;
  policyVersion: string;
  timestamp: string;
  ipMasked: string;
}
