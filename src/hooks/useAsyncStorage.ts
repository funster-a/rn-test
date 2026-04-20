import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useAsyncStorage<T>(key: string) {
  const [loading, setLoading] = useState(false);

  const save = useCallback(
    async (value: T) => {
      try {
        setLoading(true);
        await AsyncStorage.setItem(key, JSON.stringify(value));
      } finally {
        setLoading(false);
      }
    },
    [key],
  );

  const load = useCallback(async (): Promise<T | null> => {
    try {
      setLoading(true);
      const raw = await AsyncStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } finally {
      setLoading(false);
    }
  }, [key]);

  const remove = useCallback(async () => {
    await AsyncStorage.removeItem(key);
  }, [key]);

  return { save, load, remove, loading };
}
