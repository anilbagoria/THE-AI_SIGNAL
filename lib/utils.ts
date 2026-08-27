import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency in Indian numbering format (e.g. ₹ 2,50,000 / ₹ 12.5 LPA)
 */
export function formatFees(amount: number): string {
  if (!amount || amount === 0) return "Free / Disclosed on Admission";
  if (amount >= 100000) {
    const inLakhs = (amount / 100000).toFixed(2).replace(/\.00$/, "");
    return `₹${inLakhs} Lakh / yr`;
  }
  return `₹${amount.toLocaleString("en-IN")} / yr`;
}

export function formatPackage(lpa: number): string {
  if (!lpa || lpa === 0) return "N/A";
  return `₹${lpa.toFixed(1).replace(/\.0$/, "")} LPA`;
}

export function formatNumber(num: number): string {
  return num.toLocaleString("en-IN");
}

export function getRatingBadgeColor(rating: number): {
  bg: string;
  text: string;
  border: string;
} {
  if (rating >= 4.5) return { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" };
  if (rating >= 4.0) return { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" };
  if (rating >= 3.5) return { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" };
  return { bg: "bg-slate-50", text: "text-slate-700", border: "border-slate-200" };
}

export function getChanceBadge(chance: "HIGH" | "MODERATE" | "LOW") {
  switch (chance) {
    case "HIGH":
      return {
        label: "High Chance",
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
        barClass: "bg-emerald-500",
        description: "Your rank is comfortably within the historical cutoff range.",
      };
    case "MODERATE":
      return {
        label: "Moderate Chance",
        badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
        barClass: "bg-amber-500",
        description: "Your rank is near the boundary of past cutoff ranks.",
      };
    case "LOW":
    default:
      return {
        label: "Low Chance (Aspirational)",
        badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
        barClass: "bg-rose-500",
        description: "Your rank is higher than the closing rank from previous years.",
      };
  }
}
