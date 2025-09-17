import { NextRequest, NextResponse } from "next/server";
import { getAllItems } from "@/service/transactions";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const status = searchParams.get("status") || undefined;

    const rawOrder = searchParams.get("order");
    const order: "asc" | "desc" = rawOrder === "asc" ? "asc" : "desc";

    const { data, total } = await getAllItems(page, limit, status, order);

    return NextResponse.json({
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch items" },
      { status: 500 }
    );
  }
}
