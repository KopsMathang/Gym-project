'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

// Simple hardcoded login credentials
const ADMIN_USER = "admin";
const ADMIN_PASS = "fit123";

type User = {
  name: string;
  isAdmin: boolean;
};

type AuthContextType = {
  user: User | null;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const adminUser: User = {
  name: 'Admin User',
  isAdmin: true,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (username: string, pass: string): boolean => {
    if (username === ADMIN_USER && pass === ADMIN_PASS) {
      setUser(adminUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
