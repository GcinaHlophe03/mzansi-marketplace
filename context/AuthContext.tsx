"use client";

import { createContext, useEffect, useMemo, useState, ReactNode } from "react";
import type { User } from "@/types/User";
import type { LoginDto, RegisterDto } from "@/types/Auth";
import {
  loginUser,
  registerUser,
  saveAuth,
  clearAuth,
  getStoredAuth,
} from "@/services/authService";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginDto) => Promise<void>;
  register: (data: RegisterDto) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = getStoredAuth();

    if (stored) {
      setUser(stored);
    }

    setIsLoading(false);
  }, []);

  async function login(data: LoginDto) {
    const result = await loginUser(data);
    saveAuth(result);
    setUser(result);
  }

  async function register(data: RegisterDto) {
    const result = await registerUser(data);
    saveAuth(result);
    setUser(result);
  }

  function logout() {
    clearAuth();
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}