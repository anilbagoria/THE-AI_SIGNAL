import { NextRequest, NextResponse } from "next/server";
import { CollegeService } from "@/services/college.service";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { identifier: string } }
) {
  try {
    const { identifier } = params;

    if (!identifier) {
      return NextResponse.json({ error: "College identifier is required" }, { status: 400 });
    }

    // Try finding by slug first, then by ID
    let college = await CollegeService.getCollegeBySlug(identifier);
    if (!college) {
      college = await CollegeService.getCollegeById(identifier);
    }

    if (!college) {
      return NextResponse.json({ error: "College not found" }, { status: 404 });
    }

    return NextResponse.json({ data: college }, { status: 200 });
  } catch (error: any) {
    console.error("Error in GET /api/colleges/[identifier]:", error);
    return NextResponse.json(
      { error: "Internal server error while fetching college details" },
      { status: 500 }
    );
  }
}
