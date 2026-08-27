"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { College, CollegeListResponse } from "@/types";
import { CollegeCard } from "@/components/college/CollegeCard";
import { FilterPanel } from "@/components/college/FilterPanel";
import { SortDropdown } from "@/components/college/SortDropdown";
import { Pagination } from "@/components/ui/Pagination";
import { CollegeListSkeleton } from "@/components/ui/CollegeSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { SlidersHorizontal, X } from "lucide-react";

function CollegesListContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL state synchronization
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [state, setState] = useState(searchParams.get("state") || searchParams.get("location") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [minRating, setMinRating] = useState<number | undefined>(
    searchParams.get("minRating") ? Number(searchParams.get("minRating")) : undefined
  );
  const [maxFees, setMaxFees] = useState<number | undefined>(
    searchParams.get("maxFees") ? Number(searchParams.get("maxFees")) : undefined
  );
  const [sort, setSort] = useState(searchParams.get("sort") || "rating_desc");
  const [page, setPage] = useState<number>(
    searchParams.get("page") ? Number(searchParams.get("page")) : 1
  );

  // API Data State
  const [response, setResponse] = useState<CollegeListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Calculate active filter count
  const activeFilterCount = [
    search ? 1 : 0,
    state ? 1 : 0,
    type ? 1 : 0,
    minRating !== undefined ? 1 : 0,
    maxFees !== undefined ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  // Fetch colleges from API
  const fetchColleges = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (state) query.set("state", state);
    if (type) query.set("type", type);
    if (minRating !== undefined) query.set("minRating", minRating.toString());
    if (maxFees !== undefined) query.set("maxFees", maxFees.toString());
    if (sort) query.set("sort", sort);
    if (page) query.set("page", page.toString());
    query.set("limit", "10");

    try {
      const res = await fetch(`/api/colleges?${query.toString()}`, { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Failed to fetch colleges list");
      }
      const data: CollegeListResponse = await res.json();
      setResponse(data);
    } catch (err: any) {
      setError(err.message || "An error occurred while loading colleges");
    } finally {
      setIsLoading(false);
    }
  }, [search, state, type, minRating, maxFees, sort, page]);

  // Trigger fetch when parameters change
  useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  // Sync to browser URL history for bookmarkable search URLs
  useEffect(() => {
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (state) query.set("state", state);
    if (type) query.set("type", type);
    if (minRating !== undefined) query.set("minRating", minRating.toString());
    if (maxFees !== undefined) query.set("maxFees", maxFees.toString());
    if (sort && sort !== "rating_desc") query.set("sort", sort);
    if (page && page !== 1) query.set("page", page.toString());

    const qs = query.toString();
    const target = qs ? `/colleges?${qs}` : "/colleges";
    router.replace(target, { scroll: false });
  }, [search, state, type, minRating, maxFees, sort, page, router]);

  const handleResetFilters = () => {
    setSearch("");
    setState("");
    setType("");
    setMinRating(undefined);
    setMaxFees(undefined);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Title & Mobile Filter Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Explore Engineering & Higher Education Colleges
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Discover verified statistics on rankings, cutoffs, tuition fees, and placements
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-semibold text-slate-700 shadow-2xs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters ({activeFilterCount})</span>
          </button>

          {/* Sort Dropdown */}
          <SortDropdown
            sort={sort}
            onSortChange={(val) => {
              setSort(val);
              setPage(1);
            }}
          />
        </div>
      </div>

      {/* Active Filter Tags */}
      {activeFilterCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-500 font-medium">Active filters:</span>
          {search && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-slate-700">
              Search: &ldquo;{search}&rdquo;
              <button
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}
                className="hover:text-rose-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {state && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-slate-700">
              State: {state}
              <button
                onClick={() => {
                  setState("");
                  setPage(1);
                }}
                className="hover:text-rose-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {type && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-slate-700">
              Type: {type}
              <button
                onClick={() => {
                  setType("");
                  setPage(1);
                }}
                className="hover:text-rose-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {minRating !== undefined && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-slate-700">
              Rating: {minRating}+ Stars
              <button
                onClick={() => {
                  setMinRating(undefined);
                  setPage(1);
                }}
                className="hover:text-rose-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {maxFees !== undefined && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-slate-700">
              Fees &le; ₹{(maxFees / 100000).toFixed(1)}L
              <button
                onClick={() => {
                  setMaxFees(undefined);
                  setPage(1);
                }}
                className="hover:text-rose-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          <button
            onClick={handleResetFilters}
            className="text-brand-700 font-semibold hover:underline ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Grid: Sidebar Filters + College List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Desktop Sidebar Filter Panel */}
        <aside className="hidden lg:block lg:col-span-1 sticky top-20">
          <FilterPanel
            search={search}
            state={state}
            type={type}
            minRating={minRating}
            maxFees={maxFees}
            availableStates={response?.filters.availableStates || []}
            availableTypes={response?.filters.availableTypes || []}
            maxPossibleFees={response?.filters.maxFees || 600000}
            onSearchChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            onStateChange={(val) => {
              setState(val);
              setPage(1);
            }}
            onTypeChange={(val) => {
              setType(val);
              setPage(1);
            }}
            onMinRatingChange={(val) => {
              setMinRating(val);
              setPage(1);
            }}
            onMaxFeesChange={(val) => {
              setMaxFees(val);
              setPage(1);
            }}
            onReset={handleResetFilters}
            activeFilterCount={activeFilterCount}
          />
        </aside>

        {/* Mobile Filter Modal */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
            <div className="w-full max-w-xs bg-white h-full overflow-y-auto p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h3 className="font-bold text-sm text-slate-900">Refine Results</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <FilterPanel
                search={search}
                state={state}
                type={type}
                minRating={minRating}
                maxFees={maxFees}
                availableStates={response?.filters.availableStates || []}
                availableTypes={response?.filters.availableTypes || []}
                maxPossibleFees={response?.filters.maxFees || 600000}
                onSearchChange={(val) => {
                  setSearch(val);
                  setPage(1);
                }}
                onStateChange={(val) => {
                  setState(val);
                  setPage(1);
                }}
                onTypeChange={(val) => {
                  setType(val);
                  setPage(1);
                }}
                onMinRatingChange={(val) => {
                  setMinRating(val);
                  setPage(1);
                }}
                onMaxFeesChange={(val) => {
                  setMaxFees(val);
                  setPage(1);
                }}
                onReset={handleResetFilters}
                activeFilterCount={activeFilterCount}
              />

              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-2.5 bg-brand-800 text-white rounded-md text-xs font-semibold"
              >
                Apply Filters & View ({response?.pagination.total || 0})
              </button>
            </div>
          </div>
        )}

        {/* Colleges List Section */}
        <div className="lg:col-span-3 space-y-4">
          {isLoading ? (
            <CollegeListSkeleton count={4} />
          ) : error ? (
            <ErrorState message={error} onRetry={fetchColleges} />
          ) : !response || response.data.length === 0 ? (
            <EmptyState
              title="No Matching Colleges Found"
              description="No colleges match your current combination of keywords, filters, and tuition boundaries. Try resetting filters to explore all institutions."
              actionText="Reset All Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <>
              {/* Colleges Grid */}
              <div className="space-y-4">
                {response.data.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                currentPage={response.pagination.page}
                totalPages={response.pagination.totalPages}
                totalItems={response.pagination.total}
                limit={response.pagination.limit}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CollegesPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8"><CollegeListSkeleton count={4} /></div>}>
      <CollegesListContent />
    </Suspense>
  );
}
