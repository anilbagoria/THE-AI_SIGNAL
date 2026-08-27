import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { SavedCollegeService } from "@/services/saved.service";

export const dynamic = "force-dynamic";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { collegeId: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in to manage saved colleges." },
        { status: 401 }
      );
    }

    const { collegeId } = params;
    if (!collegeId) {
      return NextResponse.json({ error: "College ID is required" }, { status: 400 });
    }

    await SavedCollegeService.removeSavedCollege(user.id, collegeId);
    return NextResponse.json(
      { message: "College removed from your saved list" },
      { status: 200 }
    );
  } catch (error: any) {
    if (error.statusCode === 404) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    console.error("Error in DELETE /api/saved-colleges/[collegeId]:", error);
    return NextResponse.json(
      { error: "Internal server error while removing saved college" },
      { status: 500 }
    );
  }
}
