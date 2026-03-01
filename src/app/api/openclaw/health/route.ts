import { NextResponse } from "next/server";
import { openclawFetch } from "@/lib/openclaw-client";

export async function GET() {
  try {
    const res = await openclawFetch("/_manage/health");
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
    return NextResponse.json({ status: "error" }, { status: res.status });
  } catch {
    return NextResponse.json({ status: "unreachable" }, { status: 503 });
  }
}
