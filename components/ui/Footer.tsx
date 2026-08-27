import React from "react";
import Link from "next/link";
import { GraduationCap, ExternalLink, ShieldAlert, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand & Overview */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white">
                College<span className="text-brand-400">IQ</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              A comprehensive decision intelligence platform for Indian higher education. Search, evaluate cutoffs, compare metrics, and make confident college choices.
            </p>
            <div className="text-xs text-slate-400">
              Built with Next.js, TypeScript, TailwindCSS, and PostgreSQL.
            </div>
          </div>

          {/* Quick Discovery */}
          <div>
            <h3 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">
              Platform Features
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/colleges" className="hover:text-white transition-colors">
                  Explore Top Colleges
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-white transition-colors">
                  Side-by-Side Comparison
                </Link>
              </li>
              <li>
                <Link href="/predictor" className="hover:text-white transition-colors">
                  JEE & BITSAT Predictor
                </Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-white transition-colors">
                  Shortlisted Institutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Institution Types */}
          <div>
            <h3 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">
              Institutes by Category
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/colleges?type=IIT" className="hover:text-white transition-colors">
                  Indian Institutes of Technology (IITs)
                </Link>
              </li>
              <li>
                <Link href="/colleges?type=NIT" className="hover:text-white transition-colors">
                  National Institutes of Technology (NITs)
                </Link>
              </li>
              <li>
                <Link href="/colleges?type=IIIT" className="hover:text-white transition-colors">
                  Indian Institutes of Information Tech (IIITs)
                </Link>
              </li>
              <li>
                <Link href="/colleges?type=Private" className="hover:text-white transition-colors">
                  Top Private Universities & BITS
                </Link>
              </li>
            </ul>
          </div>

          {/* External References & Disclaimer */}
          <div>
            <h3 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">
              Reference / External Resources
            </h3>
            <p className="text-xs text-slate-400 mb-2.5">
              Product inspiration & public benchmarks:
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://www.careers360.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-brand-300 hover:text-white transition-colors"
                >
                  <span>Careers360</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://collegedunia.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-brand-300 hover:text-white transition-colors"
                >
                  <span>CollegeDunia</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Data Disclaimer Banner */}
        <div className="p-4 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs text-slate-400 flex items-start gap-3 mb-8">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium text-slate-300">
              Data & Independent Evaluation Disclaimer
            </p>
            <p className="leading-relaxed">
              CollegeIQ is an independent full-stack MVP built for technical internship evaluation. Statistics such as cutoffs, fees, and packages are curated benchmark/sample data intended solely for functional demonstration. Official counseling, cutoffs, and admissions are governed by respective authorities (JoSAA, CSAB, BITS). CollegeIQ is not affiliated with or endorsed by Careers360 or CollegeDunia.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            &copy; {new Date().getFullYear()} CollegeIQ Platform. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with precision for evaluation</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
