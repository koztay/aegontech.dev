import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { isSupportCallReport } from "@/lib/calls/call-report";
import { sendCallReport } from "@/lib/calls/send-call-report";

export const maxDuration = 60;

const digest = (value: string) => createHash("sha256").update(value).digest();

function isFromVapi(request: Request): boolean {
  const secret = process.env.VAPI_WEBHOOK_SECRET;
  const given = request.headers.get("authorization");
  return Boolean(secret && given && timingSafeEqual(digest(given), digest(`Bearer ${secret}`)));
}

/** Vapi calls this when a support call has ended; the conversation is mailed to the team. */
export async function POST(request: Request) {
  if (!isFromVapi(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!isSupportCallReport(body?.message)) {
    return NextResponse.json({ ignored: true });
  }

  try {
    await sendCallReport(body.message);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Call report not mailed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Failed to send the call report" }, { status: 500 });
  }
}
