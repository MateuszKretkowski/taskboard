// Plik: src/auth/AuthProvider.tsx
import { useEffect, useState, type ReactNode } from 'react';
import { getCurrentUser, logout } from '../api/auth';
import { AuthContext, type AuthContextValue, type Session } from './session';
import { onUnauthorized } from '../api/client';
import { useQueryClient } from '@tanstack/react-query';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>({ kind: 'checking' });
  const queryClient = useQueryClient();

  useEffect(() => {
    let ignore = false;

    getCurrentUser()
      .then(user => {
        if (!ignore) {
          setSession(user === null ? { kind: 'anonymous' } : { kind: 'authenticated', user });
        }
      })
      .catch(() => {
        if (!ignore) {
          setSession({ kind: 'anonymous' });
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => onUnauthorized(() => { queryClient.clear(); setSession({ kind: 'anonymous' })}), [queryClient]);

  const value: AuthContextValue = {
    session,
    signedIn: user => setSession({ kind: 'authenticated', user }),
    signOut: async () => {
      await logout();
      setSession({ kind: 'anonymous' });
    },
  };

  // Każdy potomek może odczytać value przez useAuth().
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}