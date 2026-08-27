"use client";

import React, { useState } from "react";
import { PredictorInput } from "@/types";
import { Compass, Sparkles, AlertCircle, ArrowRight } from "lucide-react";

interface PredictorFormProps {
  onSubmit: (input: PredictorInput) => void;
  isLoading: boolean;
}

export function PredictorForm({ onSubmit, isLoading }: PredictorFormProps) {
  const [exam, setExam] = useState("JEE Main");
  const [rank, setRank] = useState<string>("12500");
  const [category, setCategory] = useState("General");
  const [homeState, setHomeState] = useState("");
  const [type, setType] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const exams = [
    { name: "JEE Main", description: "NITs, IIITs, DTU, NSUT, State Govt & Top Deemed Colleges" },
    { name: "JEE Advanced", description: "Indian Institutes of Technology (IITs)" },
    { name: "BITSAT", description: "BITS Pilani, BITS Goa, BITS Hyderabad" },
    { name: "MHT CET", description: "COEP Pune, VJTI Mumbai, SPIT, Maharashtra State Colleges" },
  ];

  const categories = ["General", "OBC", "EWS", "SC", "ST"];

  const states = [
    "Madhya Pradesh",
    "Maharashtra",
    "Delhi",
    "Karnataka",
    "Tamil Nadu",
    "Telangana",
    "Uttar Pradesh",
    "West Bengal",
    "Rajasthan",
    "Gujarat",
    "Kerala",
    "Punjab",
    "Odisha",
    "Uttarakhand",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rankNum = parseInt(rank, 10);

    if (!rankNum || isNaN(rankNum) || rankNum <= 0) {
      setErrorMessage("Please enter a valid positive rank number");
      return;
    }

    if (rankNum > 2000000) {
      setErrorMessage("Rank must be within realistic entrance limits (under 2,000,000)");
      return;
    }

    setErrorMessage("");
    onSubmit({
      exam,
      rank: rankNum,
      category,
      homeState: homeState || undefined,
      type: type || undefined,
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-2xs">
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 mb-6">
        <div className="w-9 h-9 rounded-lg bg-brand-800 flex items-center justify-center text-white shrink-0">
          <Compass className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-bold text-base sm:text-lg text-slate-900">
            College Admission Predictor
          </h2>
          <p className="text-xs text-slate-500">
            Enter your competitive exam rank & reservation category for database cutoff matching
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {errorMessage && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-md text-xs text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* 1. Exam Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-800 block">
            Select Entrance Examination <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {exams.map((ex) => (
              <button
                key={ex.name}
                type="button"
                onClick={() => setExam(ex.name)}
                className={`p-3 text-left rounded-md border text-xs transition-all ${
                  exam === ex.name
                    ? "bg-brand-50 border-brand-500 text-brand-900 ring-1 ring-brand-500 font-medium"
                    : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="font-bold text-slate-900 mb-0.5">{ex.name}</div>
                <div className="text-[11px] text-slate-500 leading-tight">
                  {ex.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Rank & Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Rank */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-800 block">
              Your All India / Category Rank <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              min="1"
              max="2000000"
              required
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              placeholder="e.g. 12500"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 font-semibold text-slate-900"
            />
            <p className="text-[11px] text-slate-400">
              For BITSAT, enter your expected score out of 390 (e.g. 320)
            </p>
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-800 block">
              Reservation Category <span className="text-rose-500">*</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 font-medium text-slate-800"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat} (Open / Reserved)
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-400">
              Used for reservation cutoff threshold matching
            </p>
          </div>
        </div>

        {/* 3. Home State & Optional Institute Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-800 block">
              Home State / Domicile (Optional)
            </label>
            <select
              value={homeState}
              onChange={(e) => setHomeState(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-slate-700"
            >
              <option value="">All States (All India Quota)</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st} (Home State Quota)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-800 block">
              Institute Preference (Optional)
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-slate-700"
            >
              <option value="">All Types (IITs, NITs, IIITs, Top Private)</option>
              <option value="IIT">IITs only</option>
              <option value="NIT">NITs only</option>
              <option value="IIIT">IIITs only</option>
              <option value="BITS">BITS only</option>
              <option value="State University">State Universities only</option>
              <option value="Private">Private Universities only</option>
            </select>
          </div>
        </div>

        {/* Submit Action */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-800 hover:bg-brand-900 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors shadow-xs disabled:opacity-50"
          >
            {isLoading ? (
              <span>Calculating historical probabilities...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-brand-300" />
                <span>Predict My Eligible Colleges</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
