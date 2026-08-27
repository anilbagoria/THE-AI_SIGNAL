import React from "react";
import { Star } from "lucide-react";
import { getRatingBadgeColor } from "@/lib/utils";

interface RatingBadgeProps {
  rating: number;
  reviewCount?: number;
  showReviews?: boolean;
  size?: "sm" | "md" | "lg";
}

export function RatingBadge({
  rating,
  reviewCount,
  showReviews = true,
  size = "md",
}: RatingBadgeProps) {
  const { bg, text, border } = getRatingBadgeColor(rating);

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs sm:text-sm",
    lg: "px-3 py-1.5 text-sm sm:text-base font-semibold",
  };

  const starSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4",
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <span
        className={`inline-flex items-center gap-1 font-semibold rounded border ${bg} ${text} ${border} ${sizeClasses[size]}`}
      >
        <Star className={`${starSizes[size]} fill-current text-amber-500`} />
        <span>{rating.toFixed(1)}</span>
      </span>
      {showReviews && reviewCount !== undefined && (
        <span className="text-xs text-slate-500">
          ({reviewCount} reviews)
        </span>
      )}
    </div>
  );
}
