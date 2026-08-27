import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { SavedCollegeService } from "@/services/saved.service";
import { saveCollegeSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in to view saved colleges." },
        { status: 401 }
      );
    }

    const savedColleges = await SavedCollegeService.getSavedColleges(user.id);
    return NextResponse.json({ data: savedColleges }, { status: 200 });
  } catch (error: any) {
    console.error("Error in GET /api/saved-colleges:", error);
    return NextResponse.json(
      { error: "Internal server error while fetching saved colleges" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in to save colleges." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validated = saveCollegeSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validated.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const saved = await SavedCollegeService.saveCollege(user.id, validated.data.collegeId);
    return NextResponse.json(
      { message: "College saved to your shortlist", data: saved },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.statusCode === 404) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    console.error("Error in POST /api/saved-colleges:", error);
    return NextResponse.json(
      { error: "Internal server error while saving college" },
      { status: 500 }
    );
  }
}
