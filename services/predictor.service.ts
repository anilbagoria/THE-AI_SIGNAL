import prisma from "@/lib/prisma";
import { PredictorInput, PredictionResponse, PredictionItem } from "@/types";

export class PredictorService {
  /**
   * Predict college admission chances based on Cutoff data in the database
   */
  static async predict(input: PredictorInput): Promise<PredictionResponse> {
    const { exam, rank, category, homeState, type } = input;

    // Fetch cutoffs matching the exam and category (or fallback to General)
    const cutoffs = await prisma.cutoff.findMany({
      where: {
        exam: { equals: exam, mode: "insensitive" },
        OR: [
          { category: { equals: category, mode: "insensitive" } },
          { category: { equals: "General", mode: "insensitive" } },
        ],
        college: type ? { type: { equals: type, mode: "insensitive" } } : undefined,
      },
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
      orderBy: { closingRank: "asc" },
    });

    const highChance: PredictionItem[] = [];
    const moderateChance: PredictionItem[] = [];
    const lowChance: PredictionItem[] = [];

    // Track best prediction per college
    const collegeBestMap = new Map<string, PredictionItem>();

    for (const cutoff of cutoffs) {
      const closing = cutoff.closingRank;
      const collegeState = cutoff.college.state;
      const isHomeState = homeState && collegeState.toLowerCase() === homeState.toLowerCase();

      // Home state quota advantage: if user has home state, give a realistic 10% tolerance bonus
      const effectiveClosing = isHomeState && cutoff.quota === "Home State" 
        ? Math.round(closing * 1.1) 
        : closing;

      let chance: "HIGH" | "MODERATE" | "LOW" | null = null;
      let matchScore = 0;
      let reason = "";

      if (rank <= effectiveClosing * 0.85) {
        chance = "HIGH";
        matchScore = Math.min(99, Math.round(100 - (rank / effectiveClosing) * 25));
        reason = `Your rank (${rank.toLocaleString("en-IN")}) is comfortably within the past closing rank (${closing.toLocaleString("en-IN")}).`;
      } else if (rank <= effectiveClosing * 1.15) {
        chance = "MODERATE";
        matchScore = Math.min(84, Math.max(50, Math.round(75 - ((rank - effectiveClosing * 0.85) / (effectiveClosing * 0.3)) * 30)));
        reason = `Your rank (${rank.toLocaleString("en-IN")}) is close to the cutoff boundary (${closing.toLocaleString("en-IN")}).`;
      } else if (rank <= effectiveClosing * 1.6) {
        chance = "LOW";
        matchScore = Math.min(49, Math.max(15, Math.round(40 - ((rank - effectiveClosing * 1.15) / (effectiveClosing * 0.45)) * 25)));
        reason = `Aspirational option. Your rank is higher than past closing rank (${closing.toLocaleString("en-IN")}), but may be possible in spot/later rounds.`;
      }

      if (!chance) continue;

      const item: PredictionItem = {
        college: cutoff.college,
        cutoff,
        chance,
        matchScore,
        reason,
      };

      // Keep the most favorable prediction per college
      const existing = collegeBestMap.get(cutoff.collegeId);
      if (!existing) {
        collegeBestMap.set(cutoff.collegeId, item);
      } else {
        const order = { HIGH: 3, MODERATE: 2, LOW: 1 };
        if (order[chance] > order[existing.chance]) {
          collegeBestMap.set(cutoff.collegeId, item);
        } else if (order[chance] === order[existing.chance] && item.matchScore > existing.matchScore) {
          collegeBestMap.set(cutoff.collegeId, item);
        }
      }
    }

    // Populate categorized lists from deduplicated map
    for (const item of Array.from(collegeBestMap.values())) {
      if (item.chance === "HIGH") highChance.push(item);
      else if (item.chance === "MODERATE") moderateChance.push(item);
      else if (item.chance === "LOW") lowChance.push(item);
    }

    // Sort by match score descending
    highChance.sort((a, b) => b.matchScore - a.matchScore);
    moderateChance.sort((a, b) => b.matchScore - a.matchScore);
    lowChance.sort((a, b) => b.matchScore - a.matchScore);

    return {
      summary: {
        exam,
        rank,
        category,
        homeState: homeState || undefined,
        totalMatched: highChance.length + moderateChance.length + lowChance.length,
        highChanceCount: highChance.length,
        moderateChanceCount: moderateChance.length,
        lowChanceCount: lowChance.length,
      },
      predictions: {
        high: highChance,
        moderate: moderateChance,
        low: lowChance,
      },
    };
  }
}
