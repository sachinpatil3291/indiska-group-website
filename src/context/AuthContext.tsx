import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "seeker" | "provider";
  avatar?: string;
}

interface AuthContextValue {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string, role: "seeker" | "provider") => void;
  logout: () => void;
  loginModalOpen: boolean;
  signupModalOpen: boolean;
  openLoginModal: () => void;
  openSignupModal: () => void;
  closeModals: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "procare_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [signupModalOpen, setSignupModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = useCallback((email: string, _password: string) => {
    const name = email.split("@")[0];
    setUser({
      id: "user-1",
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email,
      role: "seeker",
    });
    setLoginModalOpen(false);
  }, []);

  const signup = useCallback((name: string, email: string, _password: string, role: "seeker" | "provider") => {
    setUser({ id: "user-1", name, email, role });
    setSignupModalOpen(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const openLoginModal = useCallback(() => {
    setSignupModalOpen(false);
    setLoginModalOpen(true);
  }, []);

  const openSignupModal = useCallback(() => {
    setLoginModalOpen(false);
    setSignupModalOpen(true);
  }, []);

  const closeModals = useCallback(() => {
    setLoginModalOpen(false);
    setSignupModalOpen(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!user,
        user,
        login,
        signup,
        logout,
        loginModalOpen,
        signupModalOpen,
        openLoginModal,
        openSignupModal,
        closeModals,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
