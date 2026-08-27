import React from "react";
import Link from "next/link";
import { CollegeService } from "@/services/college.service";
import { CollegeCard } from "@/components/college/CollegeCard";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import {
  Search,
  Scale,
  Compass,
  Trophy,
  Briefcase,
  Layers,
  ArrowRight,
  TrendingUp,
  Building,
  CheckCircle2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Fetch top rated & popular colleges for featured section directly via CollegeService
  const featuredResult = await CollegeService.getColleges({
    sort: "rating_desc",
    limit: 4,
  });

  const topPackageResult = await CollegeService.getColleges({
    sort: "avg_pkg_desc",
    limit: 3,
  });

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Section */}
      <section className="bg-slate-900 text-white border-b border-slate-800 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-brand-300">
            <span>Verified 2024 Cutoff & Placement Database</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Find the Right College for Your Future
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Data-driven decision engine for Indian engineering aspirants. Compare placements, analyze past cutoff ranks, and evaluate comprehensive fees across IITs, NITs, and top universities.
          </p>

          {/* Prominent Search Bar */}
          <div className="max-w-2xl mx-auto pt-2">
            <form
              action="/colleges"
              method="GET"
              className="flex flex-col sm:flex-row items-center gap-2 bg-white p-2 rounded-lg shadow-lg border border-slate-200"
            >
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="text"
                  name="search"
                  placeholder="Search colleges, cities, or courses (e.g. IIT Indore, Mumbai, B.Tech)..."
                  className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 bg-brand-800 hover:bg-brand-900 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors shrink-0 shadow-xs"
              >
                Search Colleges
              </button>
            </form>

            {/* Quick Keyword Suggestions */}
            <div className="flex items-center justify-center gap-2 flex-wrap text-xs text-slate-400 mt-3">
              <span>Popular:</span>
              <Link href="/colleges?type=IIT" className="text-brand-300 hover:underline">
                IITs
              </Link>
              <span>&bull;</span>
              <Link href="/colleges?type=NIT" className="text-brand-300 hover:underline">
                NITs
              </Link>
              <span>&bull;</span>
              <Link href="/colleges?state=Madhya Pradesh" className="text-brand-300 hover:underline">
                Madhya Pradesh
              </Link>
              <span>&bull;</span>
              <Link href="/colleges?state=Maharashtra" className="text-brand-300 hover:underline">
                Maharashtra
              </Link>
              <span>&bull;</span>
              <Link href="/colleges?state=Karnataka" className="text-brand-300 hover:underline">
                Karnataka
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Discovery Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Explore Colleges by Classification
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Browse targeted institute brackets based on governance, prestige, and location
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: "IITs", count: "23 Institutes", href: "/colleges?type=IIT", icon: Trophy },
            { label: "NITs", count: "31 Institutes", href: "/colleges?type=NIT", icon: Building },
            { label: "IIITs", count: "26 Institutes", href: "/colleges?type=IIIT", icon: Layers },
            { label: "BITS & Deemed", count: "Premier Private", href: "/colleges?type=BITS", icon: Briefcase },
            { label: "State Govt", count: "Top Subsidized", href: "/colleges?type=State University", icon: TrendingUp },
            { label: "Top ROI", count: "High Package", href: "/colleges?sort=avg_pkg_desc", icon: CheckCircle2 },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.label}
                href={cat.href}
                className="p-4 bg-white border border-slate-200 hover:border-slate-300 rounded-lg text-center transition-all hover:shadow-xs group"
              >
                <div className="w-8 h-8 rounded-md bg-slate-100 group-hover:bg-brand-50 group-hover:text-brand-700 text-slate-600 flex items-center justify-center mx-auto mb-2 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-slate-900 group-hover:text-brand-800 transition-colors">
                  {cat.label}
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">{cat.count}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Colleges Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-semibold text-brand-800 tracking-wide uppercase">
              Premier Institutions
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Highest Rated Engineering Colleges
            </h2>
          </div>
          <Link
            href="/colleges"
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>View all colleges</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredResult.data.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      </section>

      {/* 4. Two Major Feature Callouts: Comparison & Predictor */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Feature Card 1: Side-by-Side Comparison */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xs">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-800 flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Compare Up to 3 Colleges Side-by-Side
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Analyze direct differences across tuition fees, median vs highest placement packages, NIRF rankings, and campus infrastructure to make balanced decisions.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-800 hover:bg-brand-900 text-white text-xs font-semibold rounded-md transition-colors shadow-xs"
              >
                <span>Launch College Comparison Matrix</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Feature Card 2: College Predictor */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xs">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                JEE Main & Advanced College Predictor
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Input your exam rank, reservation category, and state domicile to discover your exact admission probabilities categorized into High, Moderate, and Low chance brackets.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/predictor"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-md transition-colors shadow-xs"
              >
                <span>Check My Admission Chances</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Top Placement Colleges Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-semibold text-emerald-700 tracking-wide uppercase">
            ROI & Career Outcomes
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Top Colleges by Average Salary Package
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topPackageResult.data.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      </section>

      {/* 6. Informational Disclaimer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DisclaimerBanner text="CollegeIQ is an independent decision support platform for educational exploration. Data on cutoffs, packages, and fees are based on public benchmarks and historical JoSAA/CSAB trends." />
      </section>
    </div>
  );
}
