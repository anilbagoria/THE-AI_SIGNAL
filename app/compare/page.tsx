"use client";

import React, { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useCompare } from "@/components/compare/CompareContext";
import { CompareTable } from "@/components/compare/CompareTable";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { Scale, RotateCcw } from "lucide-react";
import Link from "next/link";

function CompareContent() {
  const searchParams = useSearchParams();
  const { selectedColleges, addToCompare, clearCompare } = useCompare();

  // If IDs were passed in URL query param (e.g. ?ids=iit-bombay,iit-delhi), load them if not present
  useEffect(() => {
    const idsParam = searchParams.get("ids");
    if (idsParam) {
      const ids = idsParam.split(",").map((s) => s.trim()).filter(Boolean);
      if (ids.length > 0) {
        fetch(`/api/colleges/compare?ids=${ids.join(",")}`)
          .then((res) => res.json())
          .then((json) => {
            if (json.data && Array.isArray(json.data)) {
              json.data.forEach((col: any) => addToCompare(col));
            }
          })
          .catch((err) => console.error("Error loading URL compare ids:", err));
      }
    }
  }, [searchParams, addToCompare]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-800 text-white flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Side-by-Side College Comparison
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Evaluate placements, NIRF rank, tuition fees, and courses for up to 3 institutes
            </p>
          </div>
        </div>

        {selectedColleges.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-rose-600 bg-white border border-slate-200 rounded-md transition-colors shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Comparison</span>
            </button>
            <Link
              href="/colleges"
              className="px-3.5 py-1.5 text-xs font-semibold bg-brand-800 hover:bg-brand-900 text-white rounded-md transition-colors shadow-2xs"
            >
              + Add More Colleges
            </Link>
          </div>
        )}
      </div>

      {/* Comparison Table */}
      <CompareTable />

      {/* Notice */}
      <DisclaimerBanner text="Comparative metrics are generated from verified benchmark profiles. Placement stats, fees, and rankings are subject to annual adjustments by university academic boards." />
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8 text-center text-xs text-slate-400">Loading comparison...</div>}>
      <CompareContent />
    </Suspense>
  );
}
