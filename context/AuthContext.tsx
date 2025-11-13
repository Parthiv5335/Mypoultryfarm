import React, { createContext, useContext, useState, useEffect } from 'react';
import * as db from '@/lib/database';
import * as crypto from '@/lib/crypto';
import { router } from 'expo-router';

export type UserProfile = {
  phone: string;
  name: string | null;
  createdAt: string;
};

type AuthContextType = {
  signUp: (phone: string, pin: string, name: string | null) => Promise<void>;
  signIn: (phone: string, pin: string) => Promise<void>;
  signOut: () => void;
  session: UserProfile | null;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        await db.initDatabase();
        // In a real app, you might check AsyncStorage for a logged-in user session key
        // For this local-first app, we start logged out.
      } catch (e) {
        console.warn(e);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const authContext: AuthContextType = {
    signUp: async (phone, pin, name) => {
      const existingProfile = await db.getProfile(phone);
      if (existingProfile) {
        throw new Error('A user with this phone number already exists.');
      }

      const salt = crypto.generateSalt();
      const hash = crypto.hashPin(pin, salt);

      const createdAt = new Date().toISOString();
      await db.executeSql(
        'INSERT INTO profiles (phone, name, pinHash, pinSalt, createdAt) VALUES (?, ?, ?, ?, ?);',
        [phone, name, hash, salt, createdAt]
      );

      const newProfile: UserProfile = { phone, name, createdAt };
      setSession(newProfile);
      router.replace('/');
    },
    signIn: async (phone, pin) => {
      const profile = await db.getProfile(phone);
      if (!profile) {
        throw new Error('Invalid phone number or PIN.');
      }

      const hash = crypto.hashPin(pin, profile.pinSalt);
      if (hash !== profile.pinHash) {
        // Implement lockout logic here if desired
        throw new Error('Invalid phone number or PIN.');
      }

      const userProfile: UserProfile = {
        phone: profile.phone,
        name: profile.name,
        createdAt: profile.createdAt,
      };
      setSession(userProfile);
      router.replace('/');
    },
    signOut: () => {
      setSession(null);
      router.replace('/login');
    },
    session,
    isLoading,
  };

  return (
    <AuthContext.Provider value={authContext}>
      {children}
    </AuthContext.Provider>
  );
}
