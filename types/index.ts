export interface College {
  id: string;
  name: string;
  slug: string;
  shortName: string | null;
  city: string;
  state: string;
  location: string;
  establishedYear: number | null;
  type: string; // e.g. "IIT", "NIT", "IIIT", "BITS", "Private", "State University"
  campusSize: string | null;
  nirfRank: number | null;
  fees: number; // in INR
  rating: number; // 0-5
  reviewCount: number;
  description: string;
  averagePackage: number; // LPA
  highestPackage: number; // LPA
  medianPackage: number | null;
  placementRate: number | null;
  topRecruiters: string | null;
  image: string;
  website: string | null;
  facilities: string | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  courses?: Course[];
  reviews?: Review[];
  cutoffs?: Cutoff[];
  _count?: {
    courses?: number;
    reviews?: number;
    savedBy?: number;
  };
}

export interface Course {
  id: string;
  collegeId: string;
  name: string;
  degree: string;
  duration: string;
  fees: number;
  seats: number | null;
}

export interface Review {
  id: string;
  collegeId: string;
  userId: string;
  rating: number;
  title: string | null;
  comment: string;
  category: string | null;
  createdAt: string | Date;
  user?: {
    id: string;
    name: string;
  };
}

export interface Cutoff {
  id: string;
  collegeId: string;
  exam: string;
  courseName: string | null;
  category: string;
  quota: string;
  year: number;
  round: number;
  openingRank: number | null;
  closingRank: number;
}

export interface SavedCollegeItem {
  id: string;
  userId: string;
  collegeId: string;
  createdAt: string | Date;
  college: College;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CollegeListResponse {
  data: College[];
  pagination: PaginationMeta;
  filters: {
    availableStates: string[];
    availableTypes: string[];
    maxFees: number;
  };
}

export interface CollegeSearchParams {
  search?: string;
  state?: string;
  type?: string;
  minRating?: number;
  maxFees?: number;
  minAvgPackage?: number;
  sort?: "rating_desc" | "fees_asc" | "fees_desc" | "avg_pkg_desc" | "nirf_asc" | "name_asc";
  page?: number;
  limit?: number;
}

export interface PredictorInput {
  exam: string;
  rank: number;
  category: string;
  homeState?: string;
  preferredState?: string;
  type?: string;
}

export interface PredictionItem {
  college: College;
  cutoff: Cutoff;
  chance: "HIGH" | "MODERATE" | "LOW";
  matchScore: number;
  reason: string;
}

export interface PredictionResponse {
  summary: {
    exam: string;
    rank: number;
    category: string;
    homeState?: string;
    totalMatched: number;
    highChanceCount: number;
    moderateChanceCount: number;
    lowChanceCount: number;
  };
  predictions: {
    high: PredictionItem[];
    moderate: PredictionItem[];
    low: PredictionItem[];
  };
}
