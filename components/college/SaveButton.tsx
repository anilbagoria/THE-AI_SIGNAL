"use client";

import React, { useState } from "react";
import { Bookmark } from "lucide-react";
import { useAuth } from "@/components/auth/AuthContext";

interface SaveButtonProps {
  collegeId: string;
  className?: string;
  showText?: boolean;
}

export function SaveButton({
  collegeId,
  className = "",
  showText = false,
}: SaveButtonProps) {
  const { savedCollegeIds, toggleSaveCollege, user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);

  const isSaved = savedCollegeIds.has(collegeId);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isProcessing) return;
    setIsProcessing(true);
    await toggleSaveCollege(collegeId);
    setIsProcessing(false);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isProcessing}
      title={
        user
          ? isSaved
            ? "Remove from saved shortlist"
            : "Save to shortlist"
          : "Sign in to save this college"
      }
      className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
        isSaved
          ? "bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100"
          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900"
      } ${className}`}
      aria-label={isSaved ? "Saved" : "Save"}
    >
      <Bookmark
        className={`w-4 h-4 transition-transform active:scale-90 ${
          isSaved ? "fill-rose-600 text-rose-600" : "text-slate-400"
        }`}
      />
      {showText && <span>{isSaved ? "Shortlisted" : "Shortlist"}</span>}
    </button>
  );
}
