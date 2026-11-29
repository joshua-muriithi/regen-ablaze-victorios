import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import { SupabaseProfile } from '../lib/supabase/database';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: SupabaseProfile | null;
  isLoading: boolean;
  isConfigured: boolean;
  isAdmin: boolean;
  isStaff: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  // Preview / Staff mode switcher for development & evaluation
  setDemoStaffRole: (role: 'admin' | 'staff' | 'member' | null) => void;
  demoRole: 'admin' | 'staff' | 'member' | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<SupabaseProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [demoRole, setDemoRole] = useState<'admin' | 'staff' | 'member' | null>(() => {
    try {
      return (localStorage.getItem('ablaze_demo_role') as any) || null;
    } catch {
      return null;
    }
  });

  const isConfigured = isSupabaseConfigured();

  // Load session & profile from Supabase
  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (!isConfigured || !supabase) {
        setIsLoading(false);
        return;
      }

      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          if (session?.user) {
            await loadProfile(session.user.id);
          }
        }
      } catch (err) {
        console.warn('Auth initialization warning:', err);
      } finally {
        if (mounted) setIsLoading(false);
      }

      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
        if (!mounted) return;
        setSession(newSession);
        setUser(newSession?.user ?? null);
        if (newSession?.user) {
          await loadProfile(newSession.user.id);
        } else {
          setProfile(null);
        }
        setIsLoading(false);
      });

      return () => {
        subscription.unsubscribe();
      };
    }

    initAuth();

    return () => {
      mounted = false;
    };
  }, [isConfigured]);

  const loadProfile = async (userId: string) => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      if (!error && data) {
        setProfile(data as SupabaseProfile);
      }
    } catch (err) {
      console.warn('Failed to load user profile from Supabase:', err);
    }
  };

  const handleSetDemoRole = (role: 'admin' | 'staff' | 'member' | null) => {
    setDemoRole(role);
    if (role) {
      localStorage.setItem('ablaze_demo_role', role);
    } else {
      localStorage.removeItem('ablaze_demo_role');
    }
  };

  const signInWithEmail = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (!isConfigured || !supabase) {
      // Mock sign-in for preview mode
      if (email.toLowerCase().includes('admin') || email.toLowerCase().includes('pastor') || email.toLowerCase().includes('fraciah')) {
        handleSetDemoRole('admin');
        return { success: true };
      }
      handleSetDemoRole('staff');
      return { success: true };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sign in failed' };
    }
  };

  const signUpWithEmail = async (email: string, password: string, fullName: string): Promise<{ success: boolean; error?: string }> => {
    if (!isConfigured || !supabase) {
      handleSetDemoRole('member');
      return { success: true };
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }
        }
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sign up failed' };
    }
  };

  const signOut = async (): Promise<void> => {
    handleSetDemoRole(null);
    if (isConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
    setProfile(null);
  };

  const resetPassword = async (email: string): Promise<{ success: boolean; error?: string }> => {
    if (!isConfigured || !supabase) {
      return { success: true };
    }
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Password reset failed' };
    }
  };

  // Determine admin / staff status
  const isAdmin = demoRole === 'admin' || profile?.role === 'admin' || (user?.email?.toLowerCase().includes('admin') ?? false);
  const isStaff = isAdmin || demoRole === 'staff' || profile?.role === 'staff' || profile?.role === 'editor';

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        isLoading,
        isConfigured,
        isAdmin,
        isStaff,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        resetPassword,
        setDemoStaffRole: handleSetDemoRole,
        demoRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
