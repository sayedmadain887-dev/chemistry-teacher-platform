"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
}

interface RegisterData {
  name: string;
  email: string;
  phone: string;
  grade: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USER: User = {
  id: '1',
  name: 'أحمد محمد',
  email: 'ahmed@example.com',
  phone: '01001234567',
  grade: 'أولى ثانوي',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd9c?w=200&q=80'
};

const MOCK_ADMIN: User = {
  id: 'admin',
  name: 'أ. د. أحمد محمود',
  email: 'admin@chemistry.com',
  phone: '01000000000',
  grade: '',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80'
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('chemistry_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (email.includes('admin') || email === 'admin@chemistry.com') {
      setUser(MOCK_ADMIN);
      localStorage.setItem('chemistry_user', JSON.stringify(MOCK_ADMIN));
      return true;
    }

    const mockUser = { ...MOCK_USER, email };
    setUser(mockUser);
    localStorage.setItem('chemistry_user', JSON.stringify(mockUser));
    return true;
  };

  const register = async (data: RegisterData): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      grade: data.grade,
      role: 'student',
    };
    setUser(newUser);
    localStorage.setItem('chemistry_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('chemistry_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn: !!user,
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
