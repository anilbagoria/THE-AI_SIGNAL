"use client";

import React from "react";
import Link from "next/link";
import { College } from "@/types";
import { RatingBadge } from "@/components/ui/RatingBadge";
import { SaveButton } from "@/components/college/SaveButton";
import { useCompare } from "@/components/compare/CompareContext";
import { formatFees, formatPackage } from "@/lib/utils";
import {
  MapPin,
  Trophy,
  Briefcase,
  TrendingUp,
  Scale,
  Check,
  Building2,
} from "lucide-react";

interface CollegeCardProps {
  college: College;
}

export function CollegeCard({ college }: CollegeCardProps) {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(college.id);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (inCompare) {
      removeFromCompare(college.id);
    } else {
      addToCompare(college);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 hover:border-slate-300 transition-shadow hover:shadow-xs p-5 flex flex-col justify-between">
      <div>
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
          <div className="flex items-start gap-3.5">
            {/* College Thumbnail / Icon */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-md bg-slate-100 border border-slate-200 shrink-0 overflow-hidden relative flex items-center justify-center">
              {college.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={college.image}
                  alt={college.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <Building2 className="w-8 h-8 text-slate-400" />
              )}
            </div>

            {/* Title & Metadata */}
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="px-2 py-0.5 text-[11px] font-semibold bg-brand-50 text-brand-800 border border-brand-100 rounded">
                  {college.type}
                </span>
                {college.nirfRank && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200 rounded">
                    <Trophy className="w-3 h-3 text-amber-600" />
                    NIRF #{college.nirfRank}
                  </span>
                )}
                {college.establishedYear && (
                  <span className="text-[11px] text-slate-400">
                    Estd. {college.establishedYear}
                  </span>
                )}
              </div>

              <Link
                href={`/colleges/${college.slug}`}
                className="text-base sm:text-lg font-bold text-slate-900 hover:text-brand-600 transition-colors line-clamp-1"
              >
                {college.name}
              </Link>

              <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{college.location || `${college.city}, ${college.state}`}</span>
              </div>
            </div>
          </div>

          {/* Rating Badge & Bookmark Button */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <RatingBadge rating={college.rating} reviewCount={college.reviewCount} />
            <SaveButton collegeId={college.id} showText={false} />
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3 px-3.5 bg-slate-50 border border-slate-100 rounded-md text-xs mb-4">
          <div>
            <span className="text-slate-500 block text-[11px]">Tuition Fees</span>
            <span className="font-semibold text-slate-900">
              {formatFees(college.fees)}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">Avg. Package</span>
            <span className="font-semibold text-emerald-700">
              {formatPackage(college.averagePackage)}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">Highest CTC</span>
            <span className="font-semibold text-slate-900">
              {formatPackage(college.highestPackage)}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">Placement Rate</span>
            <span className="font-semibold text-slate-900">
              {college.placementRate ? `${college.placementRate}%` : "90%+"}
            </span>
          </div>
        </div>

        {/* Description / Summary preview */}
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
          {college.description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <button
          onClick={handleCompareClick}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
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
              <span>Add to Compare</span>
            </>
          )}
        </button>

        <Link
          href={`/colleges/${college.slug}`}
          className="inline-flex items-center justify-center px-4 py-1.5 rounded-md text-xs font-semibold text-white bg-brand-800 hover:bg-brand-900 transition-colors shadow-xs"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
