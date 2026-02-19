import { NextResponse } from "next/server";
import { getCategoryStats } from "@/lib/data";

export const dynamic = "force-static";

export async function GET() {
  try {
    const categories = getCategoryStats();
    return NextResponse.json(categories, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("[API /categories] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}
