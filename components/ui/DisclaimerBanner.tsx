import React from "react";
import { Info } from "lucide-react";

interface DisclaimerBannerProps {
  text?: string;
  className?: string;
}

export function DisclaimerBanner({
  text = "Predictions and cutoff analytics are computed from sample historical benchmark data for informational and decision-support purposes only. Actual seat allocation depends on official counselling authorities, reservation norms, and annual rank shifts.",
  className = "",
}: DisclaimerBannerProps) {
  return (
    <div
      className={`flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-600 leading-relaxed ${className}`}
    >
      <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-slate-800">Notice: </span>
        {text}
      </div>
    </div>
  );
}
