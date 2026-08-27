import prisma from "@/lib/prisma";

export class SavedCollegeService {
  /**
   * Get all saved colleges for a specific user
   */
  static async getSavedColleges(userId: string) {
    return prisma.savedCollege.findMany({
      where: { userId },
      include: {
        college: {
          include: {
            _count: {
              select: {
                courses: true,
                reviews: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  /**
   * Save a college to user's favorites
   */
  static async saveCollege(userId: string, collegeId: string) {
    // Check if college exists
    const college = await prisma.college.findUnique({
      where: { id: collegeId },
    });

    if (!college) {
      const error: any = new Error("College not found");
      error.statusCode = 404;
      throw error;
    }

    // Check if already saved
    const existing = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId,
          collegeId,
        },
      },
    });

    if (existing) {
      return existing;
    }

    return prisma.savedCollege.create({
      data: {
        userId,
        collegeId,
      },
      include: {
        college: true,
      },
    });
  }

  /**
   * Remove a saved college from user's favorites
   */
  static async removeSavedCollege(userId: string, collegeId: string) {
    // Check if exists
    const existing = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId,
          collegeId,
        },
      },
    });

    if (!existing) {
      const error: any = new Error("College is not in your saved list");
      error.statusCode = 404;
      throw error;
    }

    return prisma.savedCollege.delete({
      where: {
        userId_collegeId: {
          userId,
          collegeId,
        },
      },
    });
  }

  /**
   * Check if a specific college is saved by a user
   */
  static async isCollegeSaved(userId: string, collegeId: string): Promise<boolean> {
    const saved = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId,
          collegeId,
        },
      },
    });
    return !!saved;
  }
}
