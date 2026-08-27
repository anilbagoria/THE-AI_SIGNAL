import { NextRequest, NextResponse } from "next/server";
import { CollegeService } from "@/services/college.service";
import { collegeQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rawParams = {
      search: searchParams.get("search") || "",
      location: searchParams.get("location") || searchParams.get("state") || "",
      state: searchParams.get("state") || searchParams.get("location") || "",
      type: searchParams.get("type") || "",
      minRating: searchParams.get("minRating") || undefined,
      maxFees: searchParams.get("maxFees") || undefined,
      minAvgPackage: searchParams.get("minAvgPackage") || undefined,
      sort: searchParams.get("sort") || "rating_desc",
      page: searchParams.get("page") || 1,
      limit: searchParams.get("limit") || 10,
    };

    const validated = collegeQuerySchema.safeParse(rawParams);
    if (!validated.success) {
      return NextResponse.json(
        {
          error: "Invalid query parameters",
          details: validated.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await CollegeService.getColleges(validated.data);
    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error("Error in GET /api/colleges:", error);
    return NextResponse.json(
      { error: "Internal server error while fetching colleges" },
      { status: 500 }
    );
  }
}
