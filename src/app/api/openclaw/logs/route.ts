import { NextRequest, NextResponse } from "next/server";
import { openclawFetch } from "@/lib/openclaw-client";

export async function GET(request: NextRequest) {
  const lines = request.nextUrl.searchParams.get("lines") ?? "200";

  try {
    const res = await openclawFetch(`/_manage/logs?lines=${lines}`);
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
    return NextResponse.json(
      { error: "Failed to fetch logs" },
      { status: res.status }
    );
  } catch {
    return NextResponse.json(
      { error: "Gateway unreachable" },
      { status: 503 }
    );
  }
}
