import { NextResponse } from "next/server";
import { getObjects } from "@/lib/reflex-holiday";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const locale = searchParams.get("locale") || "nl";

    const objects = await getObjects(locale);
    return NextResponse.json(objects);
  } catch (error) {
    console.error("Reflex Holiday API error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch accommodations",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
