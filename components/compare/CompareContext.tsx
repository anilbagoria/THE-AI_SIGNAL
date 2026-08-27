"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { College } from "@/types";

interface CompareContextType {
  selectedColleges: College[];
  addToCompare: (college: College) => { success: boolean; message?: string };
  removeFromCompare: (collegeId: string) => void;
  clearCompare: () => void;
  isInCompare: (collegeId: string) => boolean;
  maxLimit: number;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

const STORAGE_KEY = "collegeiq_compare_colleges";
const MAX_COMPARE_LIMIT = 3;

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selectedColleges, setSelectedColleges] = useState<College[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSelectedColleges(parsed.slice(0, MAX_COMPARE_LIMIT));
        }
      }
    } catch (e) {
      console.error("Failed to load compare items from localStorage:", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedColleges));
    } catch (e) {
      console.error("Failed to persist compare items:", e);
    }
  }, [selectedColleges, isInitialized]);

  const addToCompare = (college: College): { success: boolean; message?: string } => {
    if (selectedColleges.some((c) => c.id === college.id || c.slug === college.slug)) {
      return { success: false, message: `${college.shortName || college.name} is already in comparison` };
    }

    if (selectedColleges.length >= MAX_COMPARE_LIMIT) {
      return {
        success: false,
        message: `You can compare a maximum of ${MAX_COMPARE_LIMIT} colleges at once. Remove one to add another.`,
      };
    }

    setSelectedColleges((prev) => [...prev, college]);
    return { success: true, message: `Added ${college.shortName || college.name} to comparison` };
  };

  const removeFromCompare = (collegeId: string) => {
    setSelectedColleges((prev) => prev.filter((c) => c.id !== collegeId && c.slug !== collegeId));
  };

  const clearCompare = () => {
    setSelectedColleges([]);
  };

  const isInCompare = (collegeId: string): boolean => {
    return selectedColleges.some((c) => c.id === collegeId || c.slug === collegeId);
  };

  return (
    <CompareContext.Provider
      value={{
        selectedColleges,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        maxLimit: MAX_COMPARE_LIMIT,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
