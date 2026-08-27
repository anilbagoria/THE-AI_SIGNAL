import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CollegeService } from "@/services/college.service";
import { RatingBadge } from "@/components/ui/RatingBadge";
import { SaveButton } from "@/components/college/SaveButton";
import { ReviewSection } from "@/components/college/ReviewSection";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { formatFees, formatPackage } from "@/lib/utils";
import {
  MapPin,
  Trophy,
  Building2,
  Calendar,
  Layers,
  IndianRupee,
  Briefcase,
  TrendingUp,
  Award,
  Globe,
  ExternalLink,
  BookOpen,
  CheckCircle2,
  Scale,
  Users,
  Compass,
} from "lucide-react";

export const dynamic = "force-dynamic";

interface CollegeDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CollegeDetailPageProps) {
  const college = await CollegeService.getCollegeBySlug(params.slug);
  if (!college) {
    return { title: "College Not Found — CollegeIQ" };
  }
  return {
    title: `${college.name} — Fees, Placements, Cutoffs & Reviews | CollegeIQ`,
    description: college.description.substring(0, 160),
  };
}

export default async function CollegeDetailPage({ params }: CollegeDetailPageProps) {
  const college = await CollegeService.getCollegeBySlug(params.slug);

  if (!college) {
    notFound();
  }

  return (
    <div className="space-y-8 pb-16">
      {/* 1. Header Banner */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-800">
              Home
            </Link>
            <span>/</span>
            <Link href="/colleges" className="hover:text-slate-800">
              Colleges
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-medium truncate">
              {college.shortName || college.name}
            </span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              {/* College Image / Logo */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                {college.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={college.image}
                    alt={college.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <Building2 className="w-10 h-10" />
                  </div>
                )}
              </div>

              {/* Title & Key Meta */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 text-xs font-bold bg-brand-50 text-brand-800 border border-brand-200 rounded">
                    {college.type}
                  </span>
                  {college.nirfRank && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 rounded">
                      <Trophy className="w-3.5 h-3.5 text-amber-600" />
                      NIRF Rank #{college.nirfRank}
                    </span>
                  )}
                  {college.establishedYear && (
                    <span className="text-xs text-slate-500">
                      Established in {college.establishedYear}
                    </span>
                  )}
                </div>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {college.name}
                </h1>

                <div className="flex items-center gap-2 text-xs text-slate-600 flex-wrap pt-0.5">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {college.location || `${college.city}, ${college.state}`}
                  </span>
                  {college.campusSize && (
                    <>
                      <span>&bull;</span>
                      <span>Campus: {college.campusSize}</span>
                    </>
                  )}
                  {college.website && (
                    <>
                      <span>&bull;</span>
                      <a
                        href={college.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-brand-700 hover:underline font-medium"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Official Website</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Header Right: Rating & CTAs */}
            <div className="flex flex-col sm:items-end justify-between gap-3 shrink-0 pt-2 md:pt-0">
              <RatingBadge rating={college.rating} reviewCount={college.reviewCount} size="lg" />

              <div className="flex items-center gap-2">
                <SaveButton collegeId={college.id} showText={true} />
                <Link
                  href={`/compare?ids=${college.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-800 hover:bg-brand-900 text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Compare College</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Highlights Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-slate-400" />
              Annual Tuition Fees
            </span>
            <div className="text-base sm:text-lg font-bold text-slate-900">
              {formatFees(college.fees)}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
              Average CTC Package
            </span>
            <div className="text-base sm:text-lg font-bold text-emerald-700">
              {formatPackage(college.averagePackage)}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-brand-600" />
              Highest Placement CTC
            </span>
            <div className="text-base sm:text-lg font-bold text-slate-900">
              {formatPackage(college.highestPackage)}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              Placement Success Rate
            </span>
            <div className="text-base sm:text-lg font-bold text-slate-900">
              {college.placementRate ? `${college.placementRate}%` : "90%+"}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content & Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Overview, Courses, Cutoffs, Reviews */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section: Overview */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-700" />
              <span>About {college.shortName || college.name}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {college.description}
            </p>
          </div>

          {/* Section: Courses & Fees */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-700" />
                <span>Offered Degree Programs ({college.courses.length})</span>
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 px-3 font-semibold">Course Name</th>
                    <th className="py-2.5 px-3 font-semibold">Degree</th>
                    <th className="py-2.5 px-3 font-semibold">Duration</th>
                    <th className="py-2.5 px-3 font-semibold">Total / Annual Fees</th>
                    <th className="py-2.5 px-3 font-semibold">Intake</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {college.courses.map((course) => (
                    <tr key={course.id} className="hover:bg-slate-50/50">
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {course.name}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">{course.degree}</td>
                      <td className="py-2.5 px-3 text-slate-600">{course.duration}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {formatFees(course.fees)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">
                        {course.seats ? `${course.seats} Seats` : "Standard"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Cutoffs Data */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-700" />
                <span>Admission Cutoffs & Ranks</span>
              </h2>
              <span className="text-xs text-slate-400">JoSAA / CSAB Benchmark</span>
            </div>

            {college.cutoffs.length === 0 ? (
              <p className="text-xs text-slate-500">
                General entrance cutoffs are available via the predictor tool.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-3 font-semibold">Exam</th>
                      <th className="py-2.5 px-3 font-semibold">Specialization</th>
                      <th className="py-2.5 px-3 font-semibold">Category</th>
                      <th className="py-2.5 px-3 font-semibold">Quota</th>
                      <th className="py-2.5 px-3 font-semibold">Closing Rank</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {college.cutoffs.map((cutoff) => (
                      <tr key={cutoff.id} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-3 font-bold text-slate-900">
                          {cutoff.exam}
                        </td>
                        <td className="py-2.5 px-3 text-slate-800">
                          {cutoff.courseName || "Core Program"}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-1.5 py-0.2 bg-slate-100 text-slate-700 rounded text-[11px]">
                            {cutoff.category}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600">{cutoff.quota}</td>
                        <td className="py-2.5 px-3 font-bold text-brand-800">
                          {cutoff.closingRank.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="pt-2">
              <Link
                href="/predictor"
                className="text-xs font-semibold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1"
              >
                <span>Check if your rank qualifies for this college in Predictor</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Section: Student Reviews */}
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <ReviewSection
              collegeId={college.id}
              collegeName={college.name}
              reviews={college.reviews}
            />
          </div>
        </div>

        {/* Right 1 Column: Placements Summary, Facilities, Quick Actions */}
        <div className="space-y-6">
          {/* Top Recruiters Box */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Top Placement Recruiters
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(college.topRecruiters || "Google, Microsoft, Amazon, Qualcomm, Intel, Apple, Texas Instruments")
                .split(",")
                .map((comp) => (
                  <span
                    key={comp}
                    className="px-2.5 py-1 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-md font-medium"
                  >
                    {comp.trim()}
                  </span>
                ))}
            </div>
          </div>

          {/* Campus Facilities Box */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Campus Facilities
            </h3>
            <div className="space-y-2 text-xs text-slate-700">
              {(college.facilities || "Central Library, Computing Lab, Sports Complex, Hostels, WiFi")
                .split(",")
                .map((fac) => (
                  <div key={fac} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{fac.trim()}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Predictor CTA Widget */}
          <div className="bg-emerald-900 text-white rounded-lg p-5 space-y-3">
            <h3 className="text-sm font-bold">Predict Admission Chances</h3>
            <p className="text-xs text-emerald-200 leading-relaxed">
              Find out if your JEE / entrance rank can secure a seat at {college.shortName || college.name}.
            </p>
            <Link
              href="/predictor"
              className="inline-block w-full py-2 bg-white text-emerald-950 font-bold text-center text-xs rounded-md shadow-xs hover:bg-emerald-50 transition-colors"
            >
              Run College Predictor
            </Link>
          </div>

          {/* Disclaimer */}
          <DisclaimerBanner
            text="Fee structures, cutoffs, and salary figures are compiled for educational evaluation purposes from sample historical benchmarks."
          />
        </div>
      </div>
    </div>
  );
}
