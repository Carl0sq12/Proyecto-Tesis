import { useCallback, useState } from 'react';

import { useFocusEffect } from 'expo-router';

import { userApi, type AuthIdentity } from '@entities/user';

export function useAuthStatus() {
  const [identity, setIdentity] = useState<AuthIdentity | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const currentIdentity = await userApi.getCurrentAuthIdentity();
      setIdentity(currentIdentity);
    } catch (currentError) {
      setError(currentError instanceof Error ? currentError.message : 'No se pudo validar la sesion.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  return {
    error,
    identity,
    isLoading,
    refresh: load,
  };
}
