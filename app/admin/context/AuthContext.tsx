'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: number;
  name: string;
  email: string;
  fullName: string;
  role: 'super_admin' | 'editor' | 'curator' | 'viewer';
}

interface AuthContextType {
  user: User | null;
  token: string | null;                    // <-- NEW
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  hasPermission: (allowedRoles: User['role'][]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // On mount, restore session from stored token
  useEffect(() => {
    const storedToken = localStorage.getItem('admin_token');
    if (!storedToken) {
      setIsLoading(false);
      return;
    }

    // Fetch current user using the token
    fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${storedToken}` },
    })
      .then(async (res) => {
        if (res.ok) {
          const userData = await res.json();
          setToken(storedToken);
          setUser({
            id: userData.id,
            name: userData.fullName,
            fullName: userData.fullName,
            email: userData.email,
            role: userData.role,
          });
        } else {
          localStorage.removeItem('admin_token');
        }
      })
      .catch((err) => console.error('Auth restore error:', err))
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) return false;

      const data = await response.json();
      const { token, id, email: userEmail, fullName, role } = data;

      localStorage.setItem('admin_token', token);
      setToken(token);
      setUser({
        id,
        name: fullName,
        fullName,
        email: userEmail,
        role: role as User['role'],
      });
      return true;
    } catch (err) {
      console.error('Login network error:', err);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
    setUser(null);
    router.push('/admin/login');
  };

  const hasPermission = (allowedRoles: User['role'][]) => {
    if (!user) return false;
    return allowedRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};