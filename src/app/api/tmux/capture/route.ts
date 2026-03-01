import { NextRequest, NextResponse } from "next/server";
import { capturePane } from "@/lib/tmux";

export async function GET(request: NextRequest) {
  const target = request.nextUrl.searchParams.get("target");
  const lines = parseInt(
    request.nextUrl.searchParams.get("lines") ?? "200",
    10
  );

  if (!target) {
    return NextResponse.json(
      { error: "Missing target parameter" },
      { status: 400 }
    );
  }

  const output = capturePane(target, lines);
  return NextResponse.json({ output });
}
