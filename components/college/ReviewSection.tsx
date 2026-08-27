"use client";

import React, { useState } from "react";
import { Review } from "@/types";
import { useAuth } from "@/components/auth/AuthContext";
import { Star, MessageSquare, User, Send, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface ReviewSectionProps {
  collegeId: string;
  collegeName: string;
  reviews: Review[];
  onReviewAdded?: (newReview: Review) => void;
}

export function ReviewSection({
  collegeId,
  collegeName,
  reviews: initialReviews,
  onReviewAdded,
}: ReviewSectionProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>(initialReviews || []);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [category, setCategory] = useState("Academics");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || comment.length < 10) {
      setErrorMessage("Review comment must be at least 10 characters long");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const res = await fetch(`/api/colleges/${collegeId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating,
          title: title.trim() || undefined,
          comment: comment.trim(),
          category,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit review");
      }

      setReviews([data.data, ...reviews]);
      if (onReviewAdded) onReviewAdded(data.data);

      setComment("");
      setTitle("");
      setSuccessMessage("Thank you! Your verified review has been published.");
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to submit review");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Reviews Summary & List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-brand-700" />
            <span>Student & Alumni Reviews ({reviews.length})</span>
          </h3>
        </div>

        {reviews.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-lg text-slate-500 text-xs">
            No reviews published yet. Be the first student to review {collegeName}!
          </div>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 bg-white border border-slate-200 rounded-lg space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs">
                      {rev.user?.name ? rev.user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-900">
                        {rev.user?.name || "Verified Student"}
                      </span>
                      {rev.category && (
                        <span className="ml-2 px-1.5 py-0.2 text-[10px] bg-slate-100 text-slate-600 rounded">
                          {rev.category}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.round(rev.rating)
                            ? "text-amber-500 fill-amber-500"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {rev.title && (
                  <h4 className="text-xs font-semibold text-slate-900">{rev.title}</h4>
                )}

                <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>

                <div className="text-[10px] text-slate-400">
                  {new Date(rev.createdAt).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Submission Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
        <h4 className="text-sm font-bold text-slate-900 mb-1">
          Share Your College Experience
        </h4>
        <p className="text-xs text-slate-500 mb-4">
          Help prospective students evaluate academic life, campus atmosphere, and placement opportunities.
        </p>

        {user ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {successMessage && (
              <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded text-xs text-rose-800">
                {errorMessage}
              </div>
            )}

            {/* Rating Stars Selector */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-slate-700">Rating:</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-0.5 focus:outline-none"
                  >
                    <Star
                      className={`w-5 h-5 transition-colors ${
                        star <= (hoverRating || rating)
                          ? "text-amber-500 fill-amber-500"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-900">{rating} / 5</span>
            </div>

            {/* Title & Category Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">
                  Headline (Optional)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Great faculty and coding environment"
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-500 focus:outline-none"
                >
                  <option value="Academics">Academics & Faculty</option>
                  <option value="Campus Life">Campus Life & Hostels</option>
                  <option value="Placements">Placements & Internships</option>
                  <option value="Infrastructure">Infrastructure & Labs</option>
                  <option value="General">General Experience</option>
                </select>
              </div>
            </div>

            {/* Comment */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                Detailed Review
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                required
                placeholder="Share specific details about classes, peers, campus culture, or placements..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-800 hover:bg-brand-900 text-white text-xs font-semibold rounded-md shadow-xs transition-colors disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? "Submitting..." : "Submit Review"}</span>
            </button>
          </form>
        ) : (
          <div className="p-4 bg-white border border-slate-200 rounded-md flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-slate-600 text-center sm:text-left">
              You must be signed in to submit an authenticated student review.
            </span>
            <Link
              href="/login"
              className="px-3.5 py-1.5 font-semibold text-brand-800 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-md transition-colors shrink-0"
            >
              Sign In to Review
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
