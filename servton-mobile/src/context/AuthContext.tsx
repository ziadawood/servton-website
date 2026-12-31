import React, { createContext, useContext, useState } from 'react';
import { API_BASE_URL, supabase } from '../lib/supabase';
import type { AppRole, AppUser } from '../types/servton';

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  error: string | null;
  signInWithPassword: (email: string, password: string, preferredRole?: AppRole) => Promise<void>;
  enterPreviewMode: (role: AppRole) => void;
  switchRole: (role: AppRole) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_OWNER: AppUser = {
  id: 'demo-owner',
  email: 'owner@example.com',
  fullName: 'Example Shop Owner',
  role: 'business_owner',
  businessName: 'Example Plumbing (DFW)',
  industry: 'Plumbing',
  serviceCity: 'Dallas',
  serviceState: 'TX',
  plan: 'starter',
  trialDaysRemaining: 14,
  servtonNumber: '(214) 555-0100',
  carrierStatus: 'under_review',
};

const DEMO_ADMIN: AppUser = {
  id: 'demo-admin',
  email: 'ops@servton.com',
  fullName: 'Lucid Dynamics Operator',
  role: 'admin_operator',
  businessName: 'Lucid Dynamics Inc · Backoffice',
  industry: 'Platform Operations',
  serviceCity: 'Dallas',
  serviceState: 'TX',
  plan: 'pro',
  trialDaysRemaining: 0,
  servtonNumber: 'Admin Console',
  carrierStatus: 'approved',
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signInWithPassword = async (
    email: string,
    password: string,
    preferredRole: AppRole = 'business_owner'
  ) => {
    setLoading(true);
    setError(null);
    try {
      const normalized = email.trim().toLowerCase();
      if (!normalized || !password) {
        setError('Please enter your email and password.');
        return;
      }

      // Live login against Servton backend (/api/login)
      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalized,
          password,
          mode: 'password',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.session) {
        setError(data?.error || 'Could not sign in. Check your email and password.');
        return;
      }

      const s = data.session;
      const isOperatorEmail =
        normalized.endsWith('@servton.com') || normalized.endsWith('@luciddynamics.com');

      setUser({
        id: s.id,
        email: s.workEmail,
        fullName: s.ownerFullName,
        role: isOperatorEmail ? preferredRole : 'business_owner',
        businessName: s.businessName,
        industry: s.industry,
        serviceCity: s.serviceCity,
        serviceState: s.serviceState,
        plan: s.selectedPlan === 'pro' ? 'pro' : 'starter',
        trialDaysRemaining: Number(s.daysRemaining ?? 14),
        servtonNumber: 'Assigned after forwarding setup',
        carrierStatus: 'pending_submission',
      });
    } catch {
      setError('Unable to reach Servton servers. Check your internet connection or use Preview Mode.');
    } finally {
      setLoading(false);
    }
  };

  const enterPreviewMode = (role: AppRole) => {
    setError(null);
    setUser(role === 'admin_operator' ? DEMO_ADMIN : DEMO_OWNER);
  };

  const switchRole = (role: AppRole) => {
    setUser((prev) => {
      if (!prev) return role === 'admin_operator' ? DEMO_ADMIN : DEMO_OWNER;
      if (role === 'admin_operator') {
        return { ...DEMO_ADMIN, email: prev.email, fullName: prev.fullName };
      }
      return { ...DEMO_OWNER, email: prev.email, fullName: prev.fullName };
    });
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut().catch(() => undefined);
    }
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        signInWithPassword,
        enterPreviewMode,
        switchRole,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
