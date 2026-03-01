import { NextResponse } from "next/server";
import { isTmuxAvailable, listSessions, listPanes } from "@/lib/tmux";

export async function GET() {
  if (!isTmuxAvailable()) {
    return NextResponse.json({ error: "tmux not found" }, { status: 404 });
  }

  const sessions = listSessions();
  const panes = listPanes();

  return NextResponse.json({ sessions, panes });
}
