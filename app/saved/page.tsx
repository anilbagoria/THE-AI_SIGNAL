"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthContext";
import { SavedCollegeItem } from "@/types";
import { CollegeCard } from "@/components/college/CollegeCard";
import { CollegeListSkeleton } from "@/components/ui/CollegeSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Bookmark, Building2, LogIn, ArrowRight } from "lucide-react";

export default function SavedCollegesPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [savedItems, setSavedItems] = useState<SavedCollegeItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSavedColleges = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/saved-colleges", { cache: "no-store" });
      if (!res.ok) {
        if (res.status === 401) {
          router.push("/login?redirect=/saved");
          return;
        }
        throw new Error("Failed to load saved colleges");
      }
      const json = await res.json();
      setSavedItems(json.data || []);
    } catch (err: any) {
      setError(err.message || "An error occurred while loading saved colleges");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        setIsLoading(false);
      } else {
        fetchSavedColleges();
      }
    }
  }, [user, authLoading]);

  // If not logged in
  if (!authLoading && !user) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center">
        <div className="bg-white border border-slate-200 rounded-lg p-8 space-y-4 shadow-2xs">
          <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">Sign in to view saved colleges</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            Your shortlisted colleges are synced to your account so you can review them across any device.
          </p>
          <Link
            href="/login?redirect=/saved"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-brand-800 hover:bg-brand-900 text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In to Your Account</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center shrink-0">
            <Bookmark className="w-5 h-5 fill-current" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Your Shortlisted Colleges
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage your prioritized institutions for upcoming admissions counseling
            </p>
          </div>
        </div>

        {savedItems.length > 0 && (
          <Link
            href="/colleges"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-md hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <span>Browse More Colleges</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* Content */}
      {isLoading || authLoading ? (
        <CollegeListSkeleton count={3} />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchSavedColleges} />
      ) : savedItems.length === 0 ? (
        <EmptyState
          title="Your Shortlist is Empty"
          description="You haven't saved any colleges yet. Browse the college directory and click the bookmark icon to save colleges you want to track."
          actionText="Explore Top Colleges"
          onAction={() => router.push("/colleges")}
          icon={<Building2 className="w-6 h-6 text-slate-400" />}
        />
      ) : (
        <div className="space-y-4">
          <div className="text-xs text-slate-500">
            Showing <strong className="text-slate-900">{savedItems.length}</strong> saved college(s)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedItems.map((item) => (
              <CollegeCard key={item.id} college={item.college} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
