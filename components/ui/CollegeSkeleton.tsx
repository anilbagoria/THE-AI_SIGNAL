import React from "react";

export function CollegeCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-5 animate-pulse space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="w-full sm:w-32 h-24 bg-slate-200 rounded-md shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-5 bg-slate-200 rounded w-3/4" />
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="flex gap-2 pt-1">
            <div className="h-6 bg-slate-200 rounded w-16" />
            <div className="h-6 bg-slate-200 rounded w-20" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-slate-100">
        <div className="h-8 bg-slate-100 rounded" />
        <div className="h-8 bg-slate-100 rounded" />
        <div className="h-8 bg-slate-100 rounded" />
        <div className="h-8 bg-slate-100 rounded" />
      </div>
      <div className="flex justify-between items-center pt-2">
        <div className="h-8 bg-slate-200 rounded w-24" />
        <div className="flex gap-2">
          <div className="h-8 bg-slate-200 rounded w-20" />
          <div className="h-8 bg-slate-200 rounded w-24" />
        </div>
      </div>
    </div>
  );
}

export function CollegeListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <CollegeCardSkeleton key={i} />
      ))}
    </div>
  );
}
