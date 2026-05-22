import { createContext, ReactNode, useContext, useEffect, useState } from "react";

import { clearAuthSession, loadAuthSession, saveAuthSession } from "../lib/auth-storage";
import { loginUser } from "../lib/parking-api";
import { AuthLoginInput, AuthSession, AuthUser } from "../types/Usuario";

type AuthContextValue = {
  session: AuthSession | null;
  loading: boolean;
  signIn: (credentials: AuthLoginInput) => Promise<AuthSession>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
  user: AuthUser | null;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      const storedSession = await loadAuthSession();

      if (isMounted) {
        setSession(storedSession);
        setLoading(false);
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const signIn = async (credentials: AuthLoginInput) => {
    const authSession = await loginUser(credentials);
    await saveAuthSession(authSession);
    setSession(authSession);
    return authSession;
  };

  const signOut = async () => {
    await clearAuthSession();
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        signIn,
        signOut,
        isAuthenticated: Boolean(session?.token),
        user: session?.user ?? null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}