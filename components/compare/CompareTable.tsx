"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { College } from "@/types";
import { useCompare } from "@/components/compare/CompareContext";
import { RatingBadge } from "@/components/ui/RatingBadge";
import { SaveButton } from "@/components/college/SaveButton";
import { formatFees, formatPackage } from "@/lib/utils";
import {
  X,
  Plus,
  Trophy,
  MapPin,
  Building2,
  Check,
  Search,
  ExternalLink,
} from "lucide-react";

interface CompareTableProps {
  initialColleges?: College[];
}

export function CompareTable({ initialColleges }: CompareTableProps) {
  const { selectedColleges, removeFromCompare, addToCompare, maxLimit } = useCompare();
  const [colleges, setColleges] = useState<College[]>(selectedColleges);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<College[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sync with context
  useEffect(() => {
    setColleges(selectedColleges);
  }, [selectedColleges]);

  // Handle autocomplete search to add colleges to comparison
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/colleges?search=${encodeURIComponent(searchQuery)}&limit=6`);
        if (res.ok) {
          const json = await res.json();
          // Filter out already selected
          const available = (json.data || []).filter(
            (c: College) => !selectedColleges.some((sel) => sel.id === c.id)
          );
          setSearchResults(available);
        }
      } catch (e) {
        console.error("Search error in compare table:", e);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedColleges]);

  if (colleges.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-12 text-center max-w-xl mx-auto my-6 space-y-4">
        <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center mx-auto">
          <Building2 className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">No Colleges in Comparison</h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          Select up to 3 colleges from the discovery page or search below to compare their placements, fees, cutoffs, and rankings side-by-side.
        </p>
        <Link
          href="/colleges"
          className="inline-flex items-center justify-center px-4 py-2 bg-brand-800 text-white text-xs font-semibold rounded-md hover:bg-brand-900 transition-colors shadow-xs"
        >
          Browse Colleges Directory
        </Link>
      </div>
    );
  }

  // Find best values across compared colleges for subtle highlight
  const lowestFees = Math.min(...colleges.map((c) => c.fees));
  const highestAvgPackage = Math.max(...colleges.map((c) => c.averagePackage));
  const highestRank = Math.min(...colleges.map((c) => c.nirfRank || 999));

  return (
    <div className="space-y-6">
      {/* Quick Search Adder if slots are available (< maxLimit) */}
      {colleges.length < maxLimit && (
        <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-900">
              Comparing {colleges.length} of {maxLimit} colleges.
            </span>{" "}
            Add {maxLimit - colleges.length} more college(s) to complete your comparison.
          </div>

          <div className="relative w-full sm:w-72">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search college to add..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            {/* Dropdown list */}
            {isSearchOpen && (searchQuery.length >= 2 || searchResults.length > 0) && (
              <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-md shadow-lg py-1 z-50 max-h-56 overflow-y-auto">
                {isSearching ? (
                  <div className="px-3 py-2 text-xs text-slate-400">Searching...</div>
                ) : searchResults.length === 0 ? (
                  <div className="px-3 py-2 text-xs text-slate-400">No matches found</div>
                ) : (
                  searchResults.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        addToCompare(c);
                        setSearchQuery("");
                        setIsSearchOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 flex items-center justify-between border-b border-slate-50 last:border-0"
                    >
                      <div className="truncate pr-2">
                        <p className="font-semibold text-slate-800 truncate">
                          {c.shortName || c.name}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">{c.city}, {c.state}</p>
                      </div>
                      <span className="px-2 py-0.5 text-[10px] font-semibold bg-brand-50 text-brand-700 rounded shrink-0">
                        + Add
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Comparison Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              {/* College Card Headers */}
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 w-44 sm:w-56 font-bold text-slate-700 bg-slate-100/70 border-r border-slate-200">
                  Parameter
                </th>
                {colleges.map((college) => (
                  <th
                    key={college.id}
                    className="p-4 min-w-[220px] sm:min-w-[260px] align-top border-r border-slate-200 last:border-r-0"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-brand-50 text-brand-800 border border-brand-200 rounded">
                          {college.type}
                        </span>
                        <button
                          onClick={() => removeFromCompare(college.id)}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Remove from comparison"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="w-full h-24 rounded-md overflow-hidden bg-slate-200 border border-slate-200">
                        {college.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={college.image}
                            alt={college.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <Building2 className="w-6 h-6" />
                          </div>
                        )}
                      </div>

                      <div>
                        <Link
                          href={`/colleges/${college.slug}`}
                          className="font-bold text-sm text-slate-900 hover:text-brand-600 block line-clamp-2"
                        >
                          {college.name}
                        </Link>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span>{college.city}, {college.state}</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <RatingBadge rating={college.rating} reviewCount={college.reviewCount} />
                        <SaveButton collegeId={college.id} />
                      </div>

                      <Link
                        href={`/colleges/${college.slug}`}
                        className="w-full inline-flex items-center justify-center py-1.5 bg-brand-800 hover:bg-brand-900 text-white text-xs font-semibold rounded transition-colors shadow-2xs"
                      >
                        Explore Profile
                      </Link>
                    </div>
                  </th>
                ))}

                {/* Add slot placeholder if less than 3 */}
                {colleges.length < maxLimit && (
                  <th className="p-4 min-w-[200px] bg-slate-50/50 border-r border-slate-200 last:border-r-0 text-center align-middle">
                    <div className="p-6 border-2 border-dashed border-slate-200 rounded-lg space-y-2">
                      <Plus className="w-6 h-6 text-slate-400 mx-auto" />
                      <p className="text-xs font-medium text-slate-600">Add Another College</p>
                      <p className="text-[11px] text-slate-400">Up to 3 institutes</p>
                    </div>
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {/* Section: Academic Ranking & History */}
              <tr className="bg-slate-100/60 font-semibold text-slate-900 text-[11px] tracking-wide uppercase">
                <td colSpan={colleges.length + 1} className="py-2 px-4">
                  1. Ranking & Institutional Overview
                </td>
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  NIRF Engineering Rank
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0">
                    {c.nirfRank ? (
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          c.nirfRank === highestRank ? "text-amber-700 font-bold" : "text-slate-800"
                        }`}
                      >
                        <Trophy className="w-3 h-3 text-amber-500" />#{c.nirfRank}
                        {c.nirfRank === highestRank && (
                          <span className="text-[10px] px-1 bg-amber-100 text-amber-800 rounded ml-1">
                            Best Rank
                          </span>
                        )}
                      </span>
                    ) : (
                      <span className="text-slate-400">Unranked / Top 100</span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Institute Category
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 font-medium text-slate-800">
                    {c.type}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Established Year
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 text-slate-700">
                    {c.establishedYear || "N/A"}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Campus Area
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 text-slate-700">
                    {c.campusSize || "Urban Campus"}
                  </td>
                ))}
              </tr>

              {/* Section: Placements */}
              <tr className="bg-slate-100/60 font-semibold text-slate-900 text-[11px] tracking-wide uppercase">
                <td colSpan={colleges.length + 1} className="py-2 px-4">
                  2. Placement Metrics
                </td>
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Average CTC Package
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0">
                    <span
                      className={`text-sm font-bold ${
                        c.averagePackage === highestAvgPackage
                          ? "text-emerald-700"
                          : "text-slate-900"
                      }`}
                    >
                      {formatPackage(c.averagePackage)}
                    </span>
                    {c.averagePackage === highestAvgPackage && (
                      <span className="ml-1.5 px-1.5 py-0.2 text-[10px] bg-emerald-100 text-emerald-800 font-semibold rounded">
                        Highest
                      </span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Highest Domestic / International CTC
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 font-semibold text-slate-900">
                    {formatPackage(c.highestPackage)}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Placement Success Rate
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 text-slate-800 font-medium">
                    {c.placementRate ? `${c.placementRate}%` : "90%+"}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Top Visiting Recruiters
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 text-slate-600 text-[11px] leading-relaxed">
                    {c.topRecruiters || "Google, Microsoft, Amazon, Qualcomm, Deloitte"}
                  </td>
                ))}
              </tr>

              {/* Section: Fees */}
              <tr className="bg-slate-100/60 font-semibold text-slate-900 text-[11px] tracking-wide uppercase">
                <td colSpan={colleges.length + 1} className="py-2 px-4">
                  3. Tuition & Course Structure
                </td>
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Annual Tuition Fees
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0">
                    <span className="text-sm font-semibold text-slate-900">
                      {formatFees(c.fees)}
                    </span>
                    {c.fees === lowestFees && (
                      <span className="ml-1.5 px-1.5 py-0.2 text-[10px] bg-blue-100 text-blue-800 font-semibold rounded">
                        Lowest Fees
                      </span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Popular Degree Programs
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 text-slate-600 text-[11px]">
                    {c.courses && c.courses.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1">
                        {c.courses.slice(0, 3).map((crs) => (
                          <li key={crs.id} className="truncate">
                            {crs.name}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      "B.Tech CSE, ECE, Mechanical"
                    )}
                  </td>
                ))}
              </tr>

              {/* Section: Campus Infrastructure */}
              <tr className="bg-slate-100/60 font-semibold text-slate-900 text-[11px] tracking-wide uppercase">
                <td colSpan={colleges.length + 1} className="py-2 px-4">
                  4. Campus Facilities
                </td>
              </tr>

              <tr>
                <td className="p-3.5 font-medium text-slate-700 bg-slate-50/70 border-r border-slate-200">
                  Key Amenities
                </td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-slate-200 last:border-r-0 text-slate-600 text-[11px] leading-relaxed">
                    {c.facilities || "Hostel, Library, Sports, Labs, WiFi, Cafeteria"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
