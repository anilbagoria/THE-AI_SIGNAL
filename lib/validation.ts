import { z } from "zod";

export const collegeQuerySchema = z.object({
  search: z.string().optional().default(""),
  location: z.string().optional().default(""),
  state: z.string().optional().default(""),
  type: z.string().optional().default(""),
  minRating: z.coerce.number().min(0).max(5).optional(),
  maxFees: z.coerce.number().min(0).optional(),
  minAvgPackage: z.coerce.number().min(0).optional(),
  sort: z
    .enum(["rating_desc", "fees_asc", "fees_desc", "avg_pkg_desc", "nirf_asc", "name_asc"])
    .optional()
    .default("rating_desc"),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().min(1).max(50).optional().default(10),
});

export const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password must not exceed 100 characters"),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const predictorSchema = z.object({
  exam: z.string().min(1, "Please select an entrance exam"),
  rank: z.coerce
    .number()
    .int("Rank must be an integer")
    .positive("Rank must be a positive number")
    .max(2000000, "Please enter a realistic rank"),
  category: z.string().min(1, "Please select a category"),
  homeState: z.string().optional().default(""),
  type: z.string().optional().default(""),
});

export const saveCollegeSchema = z.object({
  collegeId: z.string().min(1, "College ID is required"),
});

export const reviewSchema = z.object({
  collegeId: z.string().min(1, "College ID is required"),
  rating: z.coerce.number().min(1).max(5, "Rating must be between 1 and 5"),
  title: z.string().trim().max(100).optional(),
  comment: z
    .string()
    .trim()
    .min(10, "Review must be at least 10 characters long")
    .max(2000, "Review must not exceed 2000 characters"),
  category: z.string().optional(),
});
