import { NextResponse } from "next/server";
import { getAvailability } from "@/lib/reflex-holiday";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const objectId = searchParams.get("objectId");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    if (!objectId || !startDate || !endDate) {
      return NextResponse.json(
        { error: "Missing required parameters: objectId, startDate, endDate" },
        { status: 400 }
      );
    }

    const availability = await getAvailability(
      new Date(startDate),
      new Date(endDate),
      [parseInt(objectId)]
    );

    return NextResponse.json(availability);
  } catch (error) {
    console.error("Reflex Holiday availability error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch availability",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
