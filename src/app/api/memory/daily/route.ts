import { NextRequest, NextResponse } from "next/server";
import { listDailyNotes, readDailyNote } from "@/lib/memory";

export async function GET(request: NextRequest) {
  const file = request.nextUrl.searchParams.get("file");

  if (file) {
    const content = readDailyNote(file);
    if (content === null) {
      return NextResponse.json(
        { error: "Note not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ content, file });
  }

  const notes = listDailyNotes();
  return NextResponse.json({ notes });
}
