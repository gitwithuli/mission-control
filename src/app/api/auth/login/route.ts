import { NextRequest, NextResponse } from "next/server";
import { isValidToken, setAuthCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const token = body?.token;

  if (!token || !isValidToken(token)) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  await setAuthCookie(token);
  return NextResponse.json({ ok: true });
}
