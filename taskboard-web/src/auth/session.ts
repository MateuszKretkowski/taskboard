import { createContext, useContext } from "react";
import type { CurrentUserResponse } from "../api/types";

export type Session = { kind: 'checking' } | { kind: 'anonymous' } | { kind: 'authenticated'; user: CurrentUserResponse }

export type AuthContextValue = {
    session: Session;
    signedIn: (user: CurrentUserResponse) => void;
    signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (context === null) {
        throw new Error('useAuth must be used inside <AuthProvider>');
    }
    return context;
}