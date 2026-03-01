import { NextResponse } from "next/server";

export async function GET() {
  const nodeUrl = process.env.NODE_URL;
  const nodeToken = process.env.NODE_TOKEN;

  if (!nodeUrl) {
    return NextResponse.json({ status: "unconfigured" }, { status: 503 });
  }

  try {
    const res = await fetch(nodeUrl, {
      signal: AbortSignal.timeout(5000),
      headers: nodeToken ? { Authorization: `Bearer ${nodeToken}` } : {},
    });

    if (res.ok || res.status === 200) {
      const version = process.env.NODE_VERSION || "unknown";
      return NextResponse.json({ status: "ok", version });
    }
    return NextResponse.json({ status: "error" }, { status: res.status });
  } catch {
    return NextResponse.json({ status: "unreachable" }, { status: 503 });
  }
}
