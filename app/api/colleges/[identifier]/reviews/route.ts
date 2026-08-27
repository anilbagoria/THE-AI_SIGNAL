import { NextRequest, NextResponse } from "next/server";
import { CollegeService } from "@/services/college.service";
import { getCurrentUser } from "@/lib/auth";
import { reviewSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(
  request: NextRequest,
  { params }: { params: { identifier: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to submit a review." },
        { status: 401 }
      );
    }

    const { identifier } = params;
    let college = await CollegeService.getCollegeBySlug(identifier);
    if (!college) {
      college = await CollegeService.getCollegeById(identifier);
    }

    if (!college) {
      return NextResponse.json({ error: "College not found" }, { status: 404 });
    }

    const body = await request.json();
    const validated = reviewSchema.safeParse({
      ...body,
      collegeId: college.id,
    });

    if (!validated.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validated.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const review = await CollegeService.addReview(
      user.id,
      college.id,
      validated.data.rating,
      validated.data.comment,
      validated.data.title,
      validated.data.category
    );

    return NextResponse.json(
      { message: "Review submitted successfully", data: review },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error in POST /api/colleges/[identifier]/reviews:", error);
    return NextResponse.json(
      { error: "Internal server error while saving review" },
      { status: 500 }
    );
  }
}
