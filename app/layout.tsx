import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthContext";
import { CompareProvider } from "@/components/compare/CompareContext";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { CompareBar } from "@/components/compare/CompareBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CollegeIQ — College Discovery, Comparison & Predictor Platform",
  description:
    "Evaluate cutoffs, compare metrics side-by-side, predict admissions, and make confident higher education decisions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex flex-col min-h-screen font-sans bg-slate-50 text-slate-900 selection:bg-brand-500 selection:text-white">
        <AuthProvider>
          <CompareProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <CompareBar />
            <Footer />
          </CompareProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
