import React, { createContext, useContext, useState, useCallback } from 'react';
import type { AuthUser, LoginCredentials, RegisterCredentials } from '../types/auth';
import { mockUser } from '../data/mockData';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    // Simulate API call to POST /api/auth/login
    await new Promise((resolve) => setTimeout(resolve, 1000));
    void credentials;
    setUser(mockUser);
    setIsLoading(false);
  }, []);

  const register = useCallback(async (credentials: RegisterCredentials) => {
    setIsLoading(true);
    // Simulate API call to POST /api/auth/register
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ ...mockUser, name: credentials.name, email: credentials.email });
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
