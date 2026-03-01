import { NextResponse } from "next/server";
import { readMemoryFile } from "@/lib/memory";

export async function GET() {
  const content = readMemoryFile();
  if (content === null) {
    return NextResponse.json(
      { error: "MEMORY.md not found", content: "" },
      { status: 404 }
    );
  }
  return NextResponse.json({ content });
}
