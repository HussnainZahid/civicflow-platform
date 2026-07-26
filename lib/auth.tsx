"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

export type UserRole = "citizen" | "street_representative" | "union_council_officer" | "contractor" | "mayor" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  cnic?: string;
  address?: string;
  city: string;
  createdAt: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (data: SignupData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export interface SignupData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  cnic?: string;
  address?: string;
  city: string;
}

interface StoredUser extends User {
  password: string;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => ({ success: false }),
  signup: async () => ({ success: false }),
  logout: () => {},
  updateProfile: () => {},
});

const STORAGE_KEY = "civicflow_users";
const SESSION_KEY = "civicflow_session";

function getUsers(): StoredUser[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      // Initialize with default admin
      const defaultAdmin: StoredUser = {
        id: "admin-001",
        name: "System Admin",
        email: "admin@civicflow.pk",
        phone: "+92 300 0000000",
        role: "admin",
        city: "Bahawalpur",
        password: "admin123",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultAdmin]));
      return [defaultAdmin];
    }
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function getSession(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function setSession(userId: string) {
  localStorage.setItem(SESSION_KEY, userId);
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const sessionId = getSession();
    if (sessionId) {
      const users = getUsers();
      const found = users.find((u) => u.id === sessionId);
      if (found) {
        const { password, ...userWithoutPassword } = found;
        setUser(userWithoutPassword);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    
    if (!found) {
      return { success: false, error: "Invalid email or password" };
    }

    const { password: _, ...userWithoutPassword } = found;
    setUser(userWithoutPassword);
    setSession(found.id);
    return { success: true };
  }, []);

  const signup = useCallback(async (data: SignupData) => {
    const users = getUsers();
    const exists = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
    
    if (exists) {
      return { success: false, error: "Email already registered" };
    }

    const newUser: StoredUser = {
      ...data,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const { password, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    setSession(newUser.id);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    clearSession();
    router.push("/");
  }, [router]);

  const updateProfile = useCallback((data: Partial<User>) => {
    if (!user) return;
    
    const users = getUsers();
    const index = users.findIndex((u) => u.id === user.id);
    
    if (index !== -1) {
      users[index] = { ...users[index], ...data };
      saveUsers(users);
      setUser({ ...user, ...data });
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}