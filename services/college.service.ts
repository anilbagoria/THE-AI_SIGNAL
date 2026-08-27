import prisma from "@/lib/prisma";
import { CollegeSearchParams, CollegeListResponse } from "@/types";
import { Prisma } from "@prisma/client";

export class CollegeService {
  /**
   * Search and filter colleges with database pagination and dynamic metadata
   */
  static async getColleges(params: CollegeSearchParams): Promise<CollegeListResponse> {
    const {
      search = "",
      state = "",
      type = "",
      minRating,
      maxFees,
      minAvgPackage,
      sort = "rating_desc",
      page = 1,
      limit = 10,
    } = params;

    const skip = (Math.max(1, page) - 1) * Math.max(1, limit);
    const take = Math.min(50, Math.max(1, limit));

    // Construct Prisma where clause
    const where: Prisma.CollegeWhereInput = {};

    // Search filter (name, shortName, city, state, description)
    if (search && search.trim() !== "") {
      const query = search.trim();
      where.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { shortName: { contains: query, mode: "insensitive" } },
        { city: { contains: query, mode: "insensitive" } },
        { state: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ];
    }

    // State / Location filter
    if (state && state.trim() !== "") {
      where.state = { equals: state.trim(), mode: "insensitive" };
    }

    // Institution Type filter
    if (type && type.trim() !== "") {
      where.type = { equals: type.trim(), mode: "insensitive" };
    }

    // Rating filter
    if (minRating !== undefined && !isNaN(minRating)) {
      where.rating = { gte: Number(minRating) };
    }

    // Fees filter
    if (maxFees !== undefined && !isNaN(maxFees) && maxFees > 0) {
      where.fees = { lte: Number(maxFees) };
    }

    // Average Package filter
    if (minAvgPackage !== undefined && !isNaN(minAvgPackage) && minAvgPackage > 0) {
      where.averagePackage = { gte: Number(minAvgPackage) };
    }

    // Sorting definition
    let orderBy: Prisma.CollegeOrderByWithRelationInput[] = [];
    switch (sort) {
      case "fees_asc":
        orderBy = [{ fees: "asc" }, { rating: "desc" }];
        break;
      case "fees_desc":
        orderBy = [{ fees: "desc" }, { rating: "desc" }];
        break;
      case "avg_pkg_desc":
        orderBy = [{ averagePackage: "desc" }, { rating: "desc" }];
        break;
      case "nirf_asc":
        orderBy = [{ nirfRank: "asc" }, { rating: "desc" }];
        break;
      case "name_asc":
        orderBy = [{ name: "asc" }];
        break;
      case "rating_desc":
      default:
        orderBy = [{ rating: "desc" }, { averagePackage: "desc" }];
        break;
    }

    // Execute queries in parallel for high performance
    const [colleges, total, statesAgg, typesAgg, maxFeeAgg] = await Promise.all([
      prisma.college.findMany({
        where,
        orderBy,
        skip,
        take,
        include: {
          _count: {
            select: {
              courses: true,
              reviews: true,
              savedBy: true,
            },
          },
        },
      }),
      prisma.college.count({ where }),
      // Distinct states available in the whole dataset for filter dropdowns
      prisma.college.findMany({
        select: { state: true },
        distinct: ["state"],
        orderBy: { state: "asc" },
      }),
      // Distinct college types
      prisma.college.findMany({
        select: { type: true },
        distinct: ["type"],
        orderBy: { type: "asc" },
      }),
      // Max fee in the entire database
      prisma.college.aggregate({
        _max: { fees: true },
      }),
    ]);

    const totalPages = Math.ceil(total / take) || 1;

    return {
      data: colleges,
      pagination: {
        page: Number(page),
        limit: take,
        total,
        totalPages,
      },
      filters: {
        availableStates: statesAgg.map((s) => s.state).filter(Boolean),
        availableTypes: typesAgg.map((t) => t.type).filter(Boolean),
        maxFees: maxFeeAgg._max.fees || 2000000,
      },
    };
  }

  /**
   * Get college by slug with full details, courses, reviews, and cutoffs
   */
  static async getCollegeBySlug(slug: string) {
    if (!slug) return null;

    const college = await prisma.college.findUnique({
      where: { slug },
      include: {
        courses: {
          orderBy: { fees: "asc" },
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
        cutoffs: {
          orderBy: [{ year: "desc" }, { closingRank: "asc" }],
        },
        _count: {
          select: {
            courses: true,
            reviews: true,
            savedBy: true,
          },
        },
      },
    });

    return college;
  }

  /**
   * Get college by ID with full details
   */
  static async getCollegeById(id: string) {
    if (!id) return null;

    const college = await prisma.college.findUnique({
      where: { id },
      include: {
        courses: {
          orderBy: { fees: "asc" },
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
        cutoffs: {
          orderBy: [{ year: "desc" }, { closingRank: "asc" }],
        },
        _count: {
          select: {
            courses: true,
            reviews: true,
            savedBy: true,
          },
        },
      },
    });

    return college;
  }

  /**
   * Get multiple colleges by list of IDs or slugs for side-by-side comparison
   */
  static async getCollegesForComparison(identifiers: string[]) {
    if (!identifiers || identifiers.length === 0) return [];

    // Limit to max 3 identifiers as per requirement
    const targetIds = identifiers.slice(0, 3);

    const colleges = await prisma.college.findMany({
      where: {
        OR: [
          { id: { in: targetIds } },
          { slug: { in: targetIds } },
        ],
      },
      include: {
        courses: true,
        reviews: {
          take: 3,
          orderBy: { createdAt: "desc" },
        },
        cutoffs: {
          take: 10,
          orderBy: [{ year: "desc" }, { closingRank: "asc" }],
        },
        _count: {
          select: {
            courses: true,
            reviews: true,
          },
        },
      },
    });

    return colleges;
  }

  /**
   * Add a review to a college and recalculate college rating & review count
   */
  static async addReview(userId: string, collegeId: string, rating: number, comment: string, title?: string, category?: string) {
    const review = await prisma.review.create({
      data: {
        userId,
        collegeId,
        rating,
        comment,
        title: title || null,
        category: category || "General",
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // Recalculate college rating and review count
    const stats = await prisma.review.aggregate({
      where: { collegeId },
      _avg: { rating: true },
      _count: { id: true },
    });

    if (stats._avg.rating !== null) {
      await prisma.college.update({
        where: { id: collegeId },
        data: {
          rating: Number(stats._avg.rating.toFixed(1)),
          reviewCount: stats._count.id,
        },
      });
    }

    return review;
  }
}
