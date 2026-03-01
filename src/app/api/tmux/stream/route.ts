import { NextRequest } from "next/server";
import { capturePane } from "@/lib/tmux";

export async function GET(request: NextRequest) {
  const target = request.nextUrl.searchParams.get("target");

  if (!target) {
    return new Response("Missing target parameter", { status: 400 });
  }

  const encoder = new TextEncoder();
  let lastContent = "";

  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        try {
          const content = capturePane(target);
          if (content !== lastContent) {
            lastContent = content;
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ output: content })}\n\n`)
            );
          }
        } catch {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ error: "capture failed" })}\n\n`
            )
          );
        }
      }, 500);

      // Clean up on close
      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
