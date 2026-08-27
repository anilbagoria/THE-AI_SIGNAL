import { NextRequest, NextResponse } from "next/server";
import { PredictorService } from "@/services/predictor.service";
import { predictorSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validated = predictorSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        {
          error: "Invalid predictor inputs",
          details: validated.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const prediction = await PredictorService.predict(validated.data);
    return NextResponse.json({ data: prediction }, { status: 200 });
  } catch (error: any) {
    console.error("Error in POST /api/predict:", error);
    return NextResponse.json(
      { error: "Internal server error while processing college prediction" },
      { status: 500 }
    );
  }
}
