"use client";

import React, { useState } from "react";
import { PredictorInput, PredictionResponse } from "@/types";
import { PredictorForm } from "@/components/predictor/PredictorForm";
import { PredictorResult } from "@/components/predictor/PredictorResult";
import { ErrorState } from "@/components/ui/ErrorState";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { Compass, HelpCircle, Sparkles, BookCheck, ShieldCheck } from "lucide-react";

export default function PredictorPage() {
  const [predictionData, setPredictionData] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (input: PredictorInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to process college prediction");
      }

      setPredictionData(json.data);
      // Smooth scroll to results
      setTimeout(() => {
        const resultsEl = document.getElementById("prediction-results");
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during prediction");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Cutoff-Based Historical Admission Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          College Admission Predictor
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Estimate your probability of securing admission across IITs, NITs, IIITs, and top engineering universities based on your test rank and reservation category.
        </p>
      </div>

      {/* Main Predictor Form */}
      <PredictorForm onSubmit={handlePredict} isLoading={isLoading} />

      {/* Error state */}
      {error && <ErrorState title="Prediction Error" message={error} />}

      {/* Prediction Results */}
      {predictionData && (
        <div id="prediction-results" className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookCheck className="w-5 h-5 text-emerald-600" />
              <span>Personalized Admission Forecast</span>
            </h2>
          </div>

          <PredictorResult data={predictionData} />
        </div>
      )}

      {/* How the Algorithm Works Guide */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-brand-700" />
          <span>How the CollegeIQ Prediction Engine Works</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-slate-50 border border-slate-100 rounded-md space-y-1">
            <span className="font-semibold text-emerald-800">1. High Chance (&gt;85% Safety)</span>
            <p className="text-slate-600 leading-relaxed">
              Your rank is comfortably lower than the historical closing rank of previous counseling rounds.
            </p>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-100 rounded-md space-y-1">
            <span className="font-semibold text-amber-800">2. Moderate Chance (Borderline)</span>
            <p className="text-slate-600 leading-relaxed">
              Your rank sits within &plusmn;15% of past cutoff boundaries, making admission probable in later rounds.
            </p>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-100 rounded-md space-y-1">
            <span className="font-semibold text-rose-800">3. Low Chance (Aspirational)</span>
            <p className="text-slate-600 leading-relaxed">
              Cutoffs from prior years were tighter, but admission may open up during spot/special rounds.
            </p>
          </div>
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <DisclaimerBanner text="Predictions are based on available cutoff sample data and are intended for informational purposes only. Actual admission depends on official counselling rules, year, category, seat availability, and other factors." />
    </div>
  );
}
