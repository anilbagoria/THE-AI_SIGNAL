"use client";

import React from "react";
import { ArrowUpDown } from "lucide-react";

interface SortDropdownProps {
  sort: string;
  onSortChange: (value: any) => void;
}

export function SortDropdown({ sort, onSortChange }: SortDropdownProps) {
  const options = [
    { label: "Rating: High to Low", value: "rating_desc" },
    { label: "Avg. Package: High to Low", value: "avg_pkg_desc" },
    { label: "Fees: Low to High", value: "fees_asc" },
    { label: "Fees: High to Low", value: "fees_desc" },
    { label: "NIRF Rank: Top First", value: "nirf_asc" },
    { label: "Name: A to Z", value: "name_asc" },
  ];

  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      <span className="text-xs text-slate-500 font-medium hidden sm:inline">
        Sort By:
      </span>
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 font-medium text-slate-800 shadow-2xs"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
