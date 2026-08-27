import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { AuthService } from "@/services/auth.service";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const user = await AuthService.getUserProfile(session.id);
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    // Also get list of saved college IDs for quick frontend check
    const savedColleges = await prisma.savedCollege.findMany({
      where: { userId: session.id },
      select: { collegeId: true },
    });

    return NextResponse.json(
      {
        user: {
          ...user,
          savedCollegeIds: savedColleges.map((s) => s.collegeId),
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error in GET /api/auth/me:", error);
    return NextResponse.json(
      { error: "Internal server error while fetching session profile" },
      { status: 500 }
    );
  }
}
