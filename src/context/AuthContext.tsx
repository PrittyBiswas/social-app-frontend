"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";

class AuthNotReadyError extends Error {
  constructor() {
    super("Firebase is not configured. Add your keys to .env.local and restart the dev server.");
    this.name = "AuthNotReadyError";
  }
}

function requireAuth() {
  const auth = getFirebaseAuth();
  if (!auth) throw new AuthNotReadyError();
  return auth;
}

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  isConfigured: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const isConfigured = isFirebaseConfigured();

  useEffect(() => {
    if (!isConfigured) {
      // In mock mode, check if there's a stored session in localStorage
      const stored = localStorage.getItem("bondly-mock-user");
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch {
          // ignore
        }
      }
      setLoading(false);
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUser(firebaseUser);
        setLoading(false);
      },
      () => {
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [isConfigured]);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    if (!isConfigured) {
      const name = email.split("@")[0];
      const mockFirebaseUser = {
        uid: "mock-uid-" + name,
        displayName: name.charAt(0).toUpperCase() + name.slice(1),
        email: email.trim(),
        photoURL: `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`,
      } as unknown as User;
      setUser(mockFirebaseUser);
      localStorage.setItem("bondly-mock-user", JSON.stringify(mockFirebaseUser));
      return;
    }
    await signInWithEmailAndPassword(requireAuth(), email.trim(), password);
  }, [isConfigured]);

  const signUpWithEmail = useCallback(
    async (name: string, email: string, password: string) => {
      if (!isConfigured) {
        const mockFirebaseUser = {
          uid: "mock-uid-" + Date.now(),
          displayName: name.trim() || email.split("@")[0],
          email: email.trim(),
          photoURL: `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`,
        } as unknown as User;
        setUser(mockFirebaseUser);
        localStorage.setItem("bondly-mock-user", JSON.stringify(mockFirebaseUser));
        return;
      }
      const auth = requireAuth();
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      if (name.trim()) {
        await updateProfile(credential.user, { displayName: name.trim() });
      }
    },
    [isConfigured]
  );

  const signInWithGoogle = useCallback(async () => {
    if (!isConfigured) {
      const mockFirebaseUser = {
        uid: "mock-uid-google",
        displayName: "Google User",
        email: "google.user@example.com",
        photoURL: "https://i.pravatar.cc/150?img=12",
      } as unknown as User;
      setUser(mockFirebaseUser);
      localStorage.setItem("bondly-mock-user", JSON.stringify(mockFirebaseUser));
      return;
    }
    const auth = requireAuth();
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await signInWithPopup(auth, provider);
  }, [isConfigured]);

  const logout = useCallback(async () => {
    if (!isConfigured) {
      setUser(null);
      localStorage.removeItem("bondly-mock-user");
      return;
    }
    const auth = getFirebaseAuth();
    if (auth) await signOut(auth);
    setUser(null);
  }, [isConfigured]);


  const value = useMemo(
    () => ({
      user,
      loading,
      isConfigured,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      logout,
    }),
    [user, loading, isConfigured, signInWithEmail, signUpWithEmail, signInWithGoogle, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
