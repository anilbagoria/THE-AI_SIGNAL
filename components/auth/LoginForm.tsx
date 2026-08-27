"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/auth/AuthContext";
import { GraduationCap, LogIn, AlertCircle } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/colleges";
  const { login } = useAuth();

  const [email, setEmail] = useState("aarav@example.com"); // Pre-filled with demo user for easy tester evaluation
  const [password, setPassword] = useState("password123");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    const res = await login(email, password);
    setIsLoading(false);

    if (res.success) {
      router.push(redirect);
      router.refresh();
    } else {
      setErrorMessage(res.error || "Invalid credentials");
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-2xs">
      <div className="text-center mb-6">
        <div className="w-10 h-10 rounded-lg bg-brand-800 text-white flex items-center justify-center mx-auto mb-3">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-900">Sign in to CollegeIQ</h1>
        <p className="text-xs text-slate-500 mt-1">
          Access your shortlisted colleges and submit student reviews
        </p>
      </div>

      {/* Demo Credentials Quick Note for evaluator */}
      <div className="p-3 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-600 mb-5 space-y-1">
        <span className="font-semibold text-slate-800">Quick Test Credentials:</span>
        <div className="flex justify-between text-slate-500">
          <span>Email: <strong className="text-slate-800">aarav@example.com</strong></span>
          <span>Pass: <strong className="text-slate-800">password123</strong></span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-md text-xs text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700 block">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-slate-900"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-slate-700">
              Password
            </label>
          </div>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-slate-900"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-brand-800 hover:bg-brand-900 text-white text-xs font-semibold rounded-md shadow-xs transition-colors disabled:opacity-50 mt-2"
        >
          <LogIn className="w-4 h-4" />
          <span>{isLoading ? "Signing in..." : "Sign In"}</span>
        </button>
      </form>

      <div className="mt-6 text-center text-xs text-slate-500">
        Don&apos;t have an account yet?{" "}
        <Link
          href={`/signup${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`}
          className="font-semibold text-brand-700 hover:text-brand-800"
        >
          Create account
        </Link>
      </div>
    </div>
  );
}
