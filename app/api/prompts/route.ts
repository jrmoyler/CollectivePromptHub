import { NextRequest, NextResponse } from "next/server";
import { queryPrompts } from "@/lib/data";
import type {
  PromptsQueryParams,
  Category,
  SortOption,
  SupportedModel,
  Difficulty,
} from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const params: PromptsQueryParams = {
      cursor: searchParams.get("cursor") ?? undefined,
      limit: Math.min(
        parseInt(searchParams.get("limit") ?? "20", 10),
        50 // hard cap per request
      ),
      search: searchParams.get("search") ?? undefined,
      category: (searchParams.get("category") as Category | "All") ?? "All",
      sort: (searchParams.get("sort") as SortOption) ?? "newest",
      model: (searchParams.get("model") as SupportedModel | "All") ?? "All",
      difficulty: (searchParams.get("difficulty") as Difficulty | "All") ?? "All",
    };

    const result = queryPrompts(params);

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("[API /prompts] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch prompts" },
      { status: 500 }
    );
  }
}
