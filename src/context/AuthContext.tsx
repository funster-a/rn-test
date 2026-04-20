import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, StoredProfile } from '../types';

interface AuthContextData {
  profile: StoredProfile | null;
  isAuthenticated: boolean;
  isSessionLocked: boolean;
  isLoading: boolean;
  login: (profile: StoredProfile) => Promise<void>;
  logout: () => Promise<void>;
  unlockSession: () => void;
  setAuthenticatedSession: (profile: StoredProfile) => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<StoredProfile | null>(null);
  const [isSessionLocked, setIsSessionLocked] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem(STORAGE_KEYS.PROFILE);
        if (storedProfile) {
          setProfile(JSON.parse(storedProfile));
          setIsSessionLocked(true);
        }
      } catch (e) {
        console.error('Failed to load profile', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const login = async (newProfile: StoredProfile) => {
    await AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(newProfile));
    setProfile(newProfile);
    setIsSessionLocked(false);
  };

  const setAuthenticatedSession = async (newProfile: StoredProfile) => {
    setProfile(newProfile);
    setIsSessionLocked(false);
  };

  const logout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.PROFILE);
    setProfile(null);
    setIsSessionLocked(true);
  };

  const unlockSession = () => setIsSessionLocked(false);

  const isAuthenticated = !!profile;

  return (
    <AuthContext.Provider value={{ 
      profile, 
      isAuthenticated, 
      isSessionLocked, 
      isLoading, 
      login, 
      logout, 
      unlockSession,
      setAuthenticatedSession
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
