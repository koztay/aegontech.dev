import type Mail from "nodemailer/lib/mailer";

/** The support line's assistant. The Vapi account also serves other products, so every other report is ignored. */
export const SUPPORT_ASSISTANT_ID = "ce48e473-97f0-4b94-b587-edfa17262eca";

/** Larger recordings are not attached. */
export const MAX_ATTACHMENT_BYTES = 20 * 1024 * 1024;

const TIME_ZONE = "Europe/Istanbul";

interface TranscriptMessage {
  role?: string;
  message?: string;
  secondsFromStart?: number;
}

/** The parts of Vapi's `end-of-call-report` message used here. */
export interface CallReport {
  type?: string;
  endedReason?: string;
  startedAt?: string;
  endedAt?: string;
  artifact?: {
    transcript?: string;
    messages?: TranscriptMessage[];
    recordingUrl?: string;
    presignedMonoUrl?: string;
  };
  call?: { id?: string; assistantId?: string };
  customer?: { number?: string };
}

export interface Recording {
  content: Buffer;
  extension: string;
  contentType: string;
}

/** True only for a finished call on the support line. */
export function isSupportCallReport(message: CallReport | undefined): message is CallReport {
  return message?.type === "end-of-call-report" && message.call?.assistantId === SUPPORT_ASSISTANT_ID;
}

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

function transcriptOf(report: CallReport): string {
  const speaker: Record<string, string> = { user: "Caller", bot: "Assistant", assistant: "Assistant" };
  const lines = (report.artifact?.messages ?? [])
    .filter((m) => m.role && speaker[m.role] && m.message?.trim())
    // Vapi can report a sentence twice: first the part heard so far, then all of it
    .filter((m, i, all) => {
      const next = all[i + 1];
      return !(next && next.role === m.role && next.message!.trim().startsWith(m.message!.trim()));
    })
    .map((m) => `[${clock(m.secondsFromStart ?? 0)}] ${speaker[m.role!]}: ${m.message!.trim()}`);
  return lines.join("\n") || report.artifact?.transcript?.trim() || "(Nothing was said.)";
}

export function recordingUrlOf(report: CallReport): string | undefined {
  return report.artifact?.presignedMonoUrl || report.artifact?.recordingUrl;
}

/** The mail for one call: details and transcript in the text, the audio attached when there is one. */
export function buildCallMail(
  report: CallReport,
  recording: Recording | null,
  addresses: { from: string; to: string }
): Mail.Options {
  const started = report.startedAt ? new Date(report.startedAt) : null;
  const ended = report.endedAt ? new Date(report.endedAt) : null;
  const when = started
    ? new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: TIME_ZONE }).format(started)
    : "unknown time";
  const seconds = started && ended ? Math.max(0, (ended.getTime() - started.getTime()) / 1000) : 0;
  const caller = report.customer?.number?.replace(/[^\d+]/g, "") || "hidden number";
  // Vapi's own links stop working after half an hour, so a link would be useless here.
  const audio = recording
    ? "attached"
    : recordingUrlOf(report)
      ? "could not be attached; open the call in the Vapi dashboard (Call Logs) with the ID below"
      : "none";

  return {
    from: addresses.from,
    to: addresses.to,
    subject: `Support call from ${caller}, ${when}`,
    text: [
      `Caller: ${caller}`,
      `Time: ${when} (Istanbul)`,
      `Length: ${clock(seconds)}`,
      `Ended: ${report.endedReason ?? "unknown"}`,
      `Recording: ${audio}`,
      `Call ID: ${report.call?.id ?? "unknown"}`,
      "",
      "Conversation",
      "",
      transcriptOf(report),
    ].join("\n"),
    attachments: recording
      ? [
          {
            filename: `call-${report.call?.id ?? "recording"}.${recording.extension}`,
            content: recording.content,
            contentType: recording.contentType,
          },
        ]
      : [],
  };
}
