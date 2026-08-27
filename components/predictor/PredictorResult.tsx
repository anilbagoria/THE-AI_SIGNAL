"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PredictionResponse, PredictionItem } from "@/types";
import { RatingBadge } from "@/components/ui/RatingBadge";
import { SaveButton } from "@/components/college/SaveButton";
import { useCompare } from "@/components/compare/CompareContext";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { formatFees, formatPackage, getChanceBadge } from "@/lib/utils";
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Building2,
  Scale,
  Check,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface PredictorResultProps {
  data: PredictionResponse;
}

export function PredictorResult({ data }: PredictorResultProps) {
  const { summary, predictions } = data;
  const [activeTab, setActiveTab] = useState<"ALL" | "HIGH" | "MODERATE" | "LOW">("ALL");
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();

  const allPredictions = [
    ...predictions.high,
    ...predictions.moderate,
    ...predictions.low,
  ];

  const displayedList =
    activeTab === "ALL"
      ? allPredictions
      : activeTab === "HIGH"
      ? predictions.high
      : activeTab === "MODERATE"
      ? predictions.moderate
      : predictions.low;

  return (
    <div className="space-y-6">
      {/* 1. Summary Cards Header */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 text-xs font-bold bg-brand-50 text-brand-800 rounded">
                {summary.exam}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Category: <strong className="text-slate-800">{summary.category}</strong>
              </span>
              {summary.homeState && (
                <span className="text-xs text-slate-500 font-medium">
                  State: <strong className="text-slate-800">{summary.homeState}</strong>
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Admission Results for Rank {summary.rank.toLocaleString("en-IN")}
            </h3>
          </div>

          <div className="text-xs text-slate-500">
            Found <strong className="text-slate-900">{summary.totalMatched}</strong> matching colleges in database
          </div>
        </div>

        {/* 3 Categories Counter */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setActiveTab("HIGH")}
            className={`p-3 rounded-lg border text-left transition-all ${
              activeTab === "HIGH"
                ? "bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500"
                : "bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>High Chance</span>
            </div>
            <div className="text-xl font-bold text-emerald-950">
              {summary.highChanceCount}
            </div>
            <div className="text-[10px] text-emerald-700 hidden sm:block">
              Safest Admission Zone
            </div>
          </button>

          <button
            onClick={() => setActiveTab("MODERATE")}
            className={`p-3 rounded-lg border text-left transition-all ${
              activeTab === "MODERATE"
                ? "bg-amber-50 border-amber-500 ring-1 ring-amber-500"
                : "bg-amber-50/50 border-amber-200 hover:bg-amber-50"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 mb-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>Moderate</span>
            </div>
            <div className="text-xl font-bold text-amber-950">
              {summary.moderateChanceCount}
            </div>
            <div className="text-[10px] text-amber-700 hidden sm:block">
              Competitive Boundary
            </div>
          </button>

          <button
            onClick={() => setActiveTab("LOW")}
            className={`p-3 rounded-lg border text-left transition-all ${
              activeTab === "LOW"
                ? "bg-rose-50 border-rose-500 ring-1 ring-rose-500"
                : "bg-rose-50/50 border-rose-200 hover:bg-rose-50"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800 mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-rose-600" />
              <span>Low Chance</span>
            </div>
            <div className="text-xl font-bold text-rose-950">
              {summary.lowChanceCount}
            </div>
            <div className="text-[10px] text-rose-700 hidden sm:block">
              Aspirational / Spot Round
            </div>
          </button>
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <DisclaimerBanner
        text="Predictions are calculated using historical JoSAA, CSAB, and institute closing ranks. They are intended solely for guidance and do not guarantee actual allotment."
      />

      {/* Filter Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div className="flex items-center gap-2">
          {(["ALL", "HIGH", "MODERATE", "LOW"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab === tab
                  ? "bg-brand-800 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab === "ALL" && `All Recommendations (${allPredictions.length})`}
              {tab === "HIGH" && `High Chance (${summary.highChanceCount})`}
              {tab === "MODERATE" && `Moderate Chance (${summary.moderateChanceCount})`}
              {tab === "LOW" && `Aspirational (${summary.lowChanceCount})`}
            </button>
          ))}
        </div>
      </div>

      {/* Prediction Cards List */}
      {displayedList.length === 0 ? (
        <div className="p-8 text-center bg-white border border-slate-200 rounded-lg text-slate-500 text-xs">
          No colleges match the selected chance category for this rank. Try selecting "All Recommendations".
        </div>
      ) : (
        <div className="space-y-4">
          {displayedList.map((item, idx) => {
            const { college, cutoff, chance, matchScore, reason } = item;
            const chanceInfo = getChanceBadge(chance);
            const inCompare = isInCompare(college.id);

            return (
              <div
                key={`${college.id}-${idx}`}
                className="bg-white border border-slate-200 rounded-lg p-5 hover:border-slate-300 transition-all shadow-2xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  {/* Left: Thumbnail & Info */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-14 h-14 rounded-md bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                      {college.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={college.image}
                          alt={college.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Building2 className="w-6 h-6 text-slate-400" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span
                          className={`px-2 py-0.5 text-[11px] font-bold rounded border ${chanceInfo.badgeClass}`}
                        >
                          {chanceInfo.label} ({matchScore}% Match)
                        </span>
                        <span className="px-2 py-0.5 text-[11px] font-semibold bg-slate-100 text-slate-700 rounded">
                          {college.type}
                        </span>
                        {cutoff.quota && (
                          <span className="text-[11px] text-slate-500 font-medium">
                            Quota: {cutoff.quota}
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/colleges/${college.slug}`}
                        className="text-base font-bold text-slate-900 hover:text-brand-600 block line-clamp-1"
                      >
                        {college.name}
                      </Link>

                      <p className="text-xs text-slate-500 mt-0.5">
                        {college.city}, {college.state}
                      </p>
                    </div>
                  </div>

                  {/* Right: Actions & Rating */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <RatingBadge rating={college.rating} reviewCount={college.reviewCount} />
                    <SaveButton collegeId={college.id} />
                  </div>
                </div>

                {/* Match Details & Cutoff Comparison */}
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-md text-xs space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-700">
                    <div>
                      <span className="font-semibold text-slate-900">
                        Course: {cutoff.courseName || "General Engineering Program"}
                      </span>
                    </div>
                    <div className="text-slate-600">
                      Past Closing Rank:{" "}
                      <strong className="text-slate-900">
                        {cutoff.closingRank.toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>

                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    <strong>Match Analysis:</strong> {reason}
                  </p>

                  {/* Visual Match Bar */}
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${chanceInfo.barClass}`}
                      style={{ width: `${matchScore}%` }}
                    />
                  </div>
                </div>

                {/* Card Action Row */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <div className="flex items-center gap-3 text-slate-600">
                    <span>
                      Avg Package:{" "}
                      <strong className="text-slate-900">
                        {formatPackage(college.averagePackage)}
                      </strong>
                    </span>
                    <span className="hidden sm:inline">&bull;</span>
                    <span className="hidden sm:inline">
                      Fees:{" "}
                      <strong className="text-slate-900">
                        {formatFees(college.fees)}
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        inCompare
                          ? removeFromCompare(college.id)
                          : addToCompare(college)
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 border rounded-md text-xs font-medium transition-colors ${
                        inCompare
                          ? "bg-brand-50 text-brand-700 border-brand-200"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {inCompare ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-brand-600" />
                          <span>In Compare</span>
                        </>
                      ) : (
                        <>
                          <Scale className="w-3.5 h-3.5 text-slate-500" />
                          <span>Compare</span>
                        </>
                      )}
                    </button>

                    <Link
                      href={`/colleges/${college.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-brand-800 hover:bg-brand-900 text-white rounded-md font-semibold text-xs transition-colors shadow-2xs"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
