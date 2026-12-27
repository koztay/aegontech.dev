import "server-only";
import nodemailer from "nodemailer";
import {
  buildCallMail,
  MAX_ATTACHMENT_BYTES,
  recordingUrlOf,
  type CallReport,
  type Recording,
} from "@/lib/calls/call-report";

/** The recording, or null when it is missing, too large or not reachable: the transcript must go out regardless. */
async function downloadRecording(url: string | undefined): Promise<Recording | null> {
  if (!url?.startsWith("https://")) return null;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000), cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    if (Number(response.headers.get("content-length")) > MAX_ATTACHMENT_BYTES) return null;
    const content = Buffer.from(await response.arrayBuffer());
    if (!content.length || content.length > MAX_ATTACHMENT_BYTES) return null;
    const mp3 = new URL(url).pathname.endsWith(".mp3");
    return { content, extension: mp3 ? "mp3" : "wav", contentType: mp3 ? "audio/mpeg" : "audio/wav" };
  } catch (error) {
    console.error("Call recording not downloaded:", error instanceof Error ? error.message : error);
    return null;
  }
}

/** Mails one call to CALL_REPORT_TO. Throws when the mail could not be handed over, so that Vapi retries. */
export async function sendCallReport(report: CallReport): Promise<void> {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASSWORD: pass, CALL_REPORT_TO: to } = process.env;
  if (!host || !user || !pass || !to) throw new Error("Mail settings are missing");
  const port = Number(process.env.SMTP_PORT) || 465;

  const recording = await downloadRecording(recordingUrlOf(report));
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 30_000,
  });
  await transport.sendMail(buildCallMail(report, recording, { from: `"AEGONTECH calls" <${user}>`, to }));
}
