"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCompare } from "@/components/compare/CompareContext";
import { Scale, X, ArrowRight } from "lucide-react";

export function CompareBar() {
  const pathname = usePathname();
  const { selectedColleges, removeFromCompare, clearCompare, maxLimit } = useCompare();

  // Don't display floating bar if no colleges selected or if already on the compare page
  if (selectedColleges.length === 0 || pathname === "/compare") {
    return null;
  }

  return (
    <aside
      aria-label="Comparison dock"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4 animate-in slide-in-from-bottom-5 duration-200"
    >
      <div className="bg-slate-900 text-white rounded-lg shadow-xl border border-slate-800 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left: Summary & Selected Badges */}
        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-300 shrink-0">
            <Scale className="w-4 h-4" />
            <span>
              Compare ({selectedColleges.length}/{maxLimit})
            </span>
          </div>

          <div className="flex items-center gap-2">
            {selectedColleges.map((col) => (
              <div
                key={col.id}
                className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-md text-xs text-slate-200 max-w-[140px] truncate"
              >
                <span className="truncate">{col.shortName || col.name}</span>
                <button
                  onClick={() => removeFromCompare(col.id)}
                  className="text-slate-400 hover:text-white p-0.5 rounded focus:outline-none"
                  title="Remove from comparison"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={clearCompare}
            className="px-2.5 py-1 text-xs text-slate-400 hover:text-white transition-colors"
          >
            Clear All
          </button>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold rounded-md shadow-xs transition-colors shrink-0"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
