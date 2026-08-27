"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { UserSession } from "@/types";

interface AuthContextType {
  user: (UserSession & { savedCollegeIds?: string[] }) | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  savedCollegeIds: Set<string>;
  toggleSaveCollege: (collegeId: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<(UserSession & { savedCollegeIds?: string[] }) | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [savedCollegeIds, setSavedCollegeIds] = useState<Set<string>>(new Set());

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          setSavedCollegeIds(new Set(data.user.savedCollegeIds || []));
        } else {
          setUser(null);
          setSavedCollegeIds(new Set());
        }
      } else {
        setUser(null);
        setSavedCollegeIds(new Set());
      }
    } catch {
      setUser(null);
      setSavedCollegeIds(new Set());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || "Login failed" };
      }

      await refreshUser();
      return { success: true };
    } catch {
      return { success: false, error: "Network error occurred during login" };
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || "Signup failed" };
      }

      await refreshUser();
      return { success: true };
    } catch {
      return { success: false, error: "Network error occurred during registration" };
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setSavedCollegeIds(new Set());
      window.location.href = "/login";
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  const toggleSaveCollege = async (collegeId: string): Promise<boolean> => {
    if (!user) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return false;
    }

    const isAlreadySaved = savedCollegeIds.has(collegeId);

    // Optimistic UI update
    setSavedCollegeIds((prev) => {
      const next = new Set(prev);
      if (isAlreadySaved) next.delete(collegeId);
      else next.add(collegeId);
      return next;
    });

    try {
      if (isAlreadySaved) {
        const res = await fetch(`/api/saved-colleges/${collegeId}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to remove");
      } else {
        const res = await fetch("/api/saved-colleges", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ collegeId }),
        });
        if (!res.ok) throw new Error("Failed to save");
      }
      return true;
    } catch (e) {
      // Rollback on error
      setSavedCollegeIds((prev) => {
        const next = new Set(prev);
        if (isAlreadySaved) next.add(collegeId);
        else next.delete(collegeId);
        return next;
      });
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        refreshUser,
        savedCollegeIds,
        toggleSaveCollege,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
