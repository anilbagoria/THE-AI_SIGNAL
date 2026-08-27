"use client";

import React from "react";
import { Filter, RotateCcw, Search, MapPin, Building, Star, IndianRupee } from "lucide-react";
import { formatFees } from "@/lib/utils";

interface FilterPanelProps {
  search: string;
  state: string;
  type: string;
  minRating: number | undefined;
  maxFees: number | undefined;
  availableStates: string[];
  availableTypes: string[];
  maxPossibleFees?: number;
  onSearchChange: (val: string) => void;
  onStateChange: (val: string) => void;
  onTypeChange: (val: string) => void;
  onMinRatingChange: (val: number | undefined) => void;
  onMaxFeesChange: (val: number | undefined) => void;
  onReset: () => void;
  activeFilterCount: number;
}

export function FilterPanel({
  search,
  state,
  type,
  minRating,
  maxFees,
  availableStates,
  availableTypes,
  maxPossibleFees = 600000,
  onSearchChange,
  onStateChange,
  onTypeChange,
  onMinRatingChange,
  onMaxFeesChange,
  onReset,
  activeFilterCount,
}: FilterPanelProps) {
  const ratingOptions = [
    { label: "Any Rating", value: undefined },
    { label: "4.5 & above", value: 4.5 },
    { label: "4.0 & above", value: 4.0 },
    { label: "3.5 & above", value: 3.5 },
  ];

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-5 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-800" />
          <h2 className="font-bold text-sm text-slate-900">Filters</h2>
          {activeFilterCount > 0 && (
            <span className="px-1.5 py-0.2 text-[11px] font-semibold bg-brand-100 text-brand-800 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* 1. Keyword Search */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700 block">
          Search by Name / City
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="e.g. IIT, Indore, Mumbai..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-colors"
          />
        </div>
      </div>

      {/* 2. State / Location Dropdown */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700 block">
          Location / State
        </label>
        <div className="relative">
          <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <select
            value={state}
            onChange={(e) => onStateChange(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-colors text-slate-700 appearance-none"
          >
            <option value="">All States / Pan-India</option>
            {availableStates.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3. Institute Type */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-700 block">
          Institute Type
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onTypeChange("")}
            className={`px-2.5 py-1.5 rounded text-xs font-medium border text-left transition-colors ${
              type === ""
                ? "bg-brand-50 text-brand-800 border-brand-300 font-semibold"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            All Types
          </button>
          {availableTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onTypeChange(t)}
              className={`px-2.5 py-1.5 rounded text-xs font-medium border text-left truncate transition-colors ${
                type === t
                  ? "bg-brand-50 text-brand-800 border-brand-300 font-semibold"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Minimum Rating */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700 block">
          Minimum Rating
        </label>
        <div className="space-y-1">
          {ratingOptions.map((opt) => (
            <label
              key={opt.label}
              className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-900 cursor-pointer py-0.5"
            >
              <input
                type="radio"
                name="rating"
                checked={minRating === opt.value}
                onChange={() => onMinRatingChange(opt.value)}
                className="text-brand-600 focus:ring-brand-500 h-3.5 w-3.5"
              />
              <span className="flex items-center gap-1">
                {opt.value && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                <span>{opt.label}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 5. Max Fees Filter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-700">
            Max Annual Fees
          </label>
          <span className="text-xs font-medium text-brand-700">
            {maxFees ? formatFees(maxFees) : "Any"}
          </span>
        </div>
        <input
          type="range"
          min="50000"
          max={maxPossibleFees}
          step="25000"
          value={maxFees || maxPossibleFees}
          onChange={(e) => onMaxFeesChange(Number(e.target.value))}
          className="w-full accent-brand-800 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>₹50K</span>
          <span>{formatFees(maxPossibleFees)}</span>
        </div>
      </div>
    </div>
  );
}
