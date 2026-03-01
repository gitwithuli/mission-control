import { NextResponse } from "next/server";
import { openclawFetch } from "@/lib/openclaw-client";

export async function GET() {
  try {
    const res = await openclawFetch("/_manage/model");
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
    return NextResponse.json({ error: "Failed to fetch model info" }, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Gateway unreachable" }, { status: 503 });
  }
}
