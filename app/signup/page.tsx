import React, { Suspense } from "react";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata = {
  title: "Create an Account — CollegeIQ",
  description: "Join CollegeIQ to shortlist colleges, compare metrics, and submit reviews.",
};

export default function SignupPage() {
  return (
    <div className="min-h-[calc(100vh-16rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<div className="text-center text-xs text-slate-400">Loading...</div>}>
        <SignupForm />
      </Suspense>
    </div>
  );
}
