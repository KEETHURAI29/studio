'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';

export type User = {
  name: string;
  email: string;
  role: 'elderly' | 'caregiver';
};

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const login = useCallback((userData: User) => {
    // In a real app, this would be an async call to Firebase Auth
    // and you'd likely store a token.
    setUser(userData);
    router.push('/dashboard');
  }, [router]);

  const logout = useCallback(() => {
    setUser(null);
    router.push('/');
  }, [router]);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
