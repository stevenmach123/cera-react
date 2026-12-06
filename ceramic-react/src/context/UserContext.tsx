import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface User {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface SignUpData extends User {
  confirmPassword: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface UserContextValue {
  session: User | null;
  isAuthOpen: boolean;
  isUserMenuOpen: boolean;
  openAuth: () => void;
  closeAuth: () => void;
  openUserMenu: () => void;
  closeUserMenu: () => void;
  signIn: (email: string, password: string) => AuthResult;
  signUp: (data: SignUpData) => AuthResult;
  logout: () => void;
}

const USERS_KEY = 'hc_users';
const SESSION_KEY = 'hc_session';

function loadUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function loadSession(): User | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<User | null>(loadSession);
  const [isAuthOpen, setAuthOpen] = useState(false);
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  }, [session]);

  const signIn = (email: string, password: string): AuthResult => {
    const user = loadUsers().find(
      (u) => u.email === email.trim() && u.password === password
    );
    if (!user) {
      return {
        ok: false,
        error: 'Either your username or password not correct, please retry',
      };
    }
    setSession(user);
    setAuthOpen(false);
    return { ok: true };
  };

  const signUp = (data: SignUpData): AuthResult => {
    const users = loadUsers();
    const email = data.email.trim();
    const username = data.username.trim();

    if (!data.name.trim() || !username || !email || !data.password) {
      return { ok: false, error: 'Please fill all fields' };
    }
    if (data.password !== data.confirmPassword) {
      return { ok: false, error: 'Password and confirm password do not match' };
    }
    if (users.some((u) => u.email === email)) {
      return { ok: false, error: 'Email already exists' };
    }
    if (users.some((u) => u.username === username)) {
      return { ok: false, error: 'Username already exists' };
    }

    const user: User = { name: data.name.trim(), username, email, password: data.password };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
    setSession(user);
    setAuthOpen(false);
    return { ok: true };
  };

  const logout = () => {
    setSession(null);
    setUserMenuOpen(false);
  };

  const value: UserContextValue = {
    session,
    isAuthOpen,
    isUserMenuOpen,
    openAuth: () => setAuthOpen(true),
    closeAuth: () => setAuthOpen(false),
    openUserMenu: () => setUserMenuOpen(true),
    closeUserMenu: () => setUserMenuOpen(false),
    signIn,
    signUp,
    logout,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  console.log("ctx",ctx)
  if (ctx === null) throw Error('useUser must be used within UserProvider');
  return ctx;
}