import { NextRequest, NextResponse } from "next/server";
import { CollegeService } from "@/services/college.service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const idsParam = searchParams.get("ids") || "";
    
    if (!idsParam) {
      return NextResponse.json({ data: [] }, { status: 200 });
    }

    const identifiers = idsParam
      .split(",")
      .map((id) => id.trim())
      .filter((id) => id.length > 0);

    if (identifiers.length === 0) {
      return NextResponse.json({ data: [] }, { status: 200 });
    }

    if (identifiers.length > 3) {
      return NextResponse.json(
        { error: "Maximum comparison limit is 3 colleges" },
        { status: 400 }
      );
    }

    const colleges = await CollegeService.getCollegesForComparison(identifiers);
    return NextResponse.json({ data: colleges }, { status: 200 });
  } catch (error: any) {
    console.error("Error in GET /api/colleges/compare:", error);
    return NextResponse.json(
      { error: "Internal server error while comparing colleges" },
      { status: 500 }
    );
  }
}
