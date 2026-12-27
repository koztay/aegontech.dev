import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const sendMail = vi.fn();
const createTransport = vi.fn((_options: unknown) => ({ sendMail }));
vi.mock("server-only", () => ({}));
vi.mock("nodemailer", () => ({ default: { createTransport } }));

const SUPPORT = "ce48e473-97f0-4b94-b587-edfa17262eca";
const report = {
  type: "end-of-call-report",
  endedReason: "customer-ended-call",
  startedAt: "2026-12-27T10:00:00.000Z",
  endedAt: "2026-12-27T10:01:05.000Z",
  artifact: {
    messages: [
      { role: "system", message: "secret prompt" },
      { role: "bot", message: "How can I help?", secondsFromStart: 1.2 },
      { role: "user", message: "My TV", secondsFromStart: 64 },
      { role: "user", message: "My TV does not show up.", secondsFromStart: 64 },
    ],
    recordingUrl: "https://storage.vapi.ai/a.wav",
  },
  call: { id: "call-1", assistantId: SUPPORT },
  customer: { number: "+14155550123" },
};

const post = async (message: unknown, authorization = "Bearer hook-secret") => {
  const { POST } = await import("@/app/api/vapi/call-report/route");
  return POST(
    new Request("http://localhost/api/vapi/call-report", {
      method: "POST",
      headers: { authorization },
      body: typeof message === "string" ? message : JSON.stringify({ message }),
    })
  );
};

let errSpy: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  vi.stubEnv("VAPI_WEBHOOK_SECRET", "hook-secret");
  vi.stubEnv("SMTP_HOST", "mail.example.com");
  vi.stubEnv("SMTP_PORT", "465");
  vi.stubEnv("SMTP_USER", "calls@example.com");
  vi.stubEnv("SMTP_PASSWORD", "pw");
  vi.stubEnv("CALL_REPORT_TO", "owner@example.com");
  vi.stubGlobal("fetch", vi.fn(async () => new Response(new Uint8Array([1, 2, 3]))));
  sendMail.mockReset().mockResolvedValue({});
  errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  errSpy.mockRestore();
});

describe("POST /api/vapi/call-report", () => {
  it("mails the conversation with the recording attached", async () => {
    expect((await post(report)).status).toBe(200);
    const mail = sendMail.mock.calls[0][0];
    expect(mail.to).toBe("owner@example.com");
    expect(mail.subject).toContain("+14155550123");
    expect(mail.text).toContain("Length: 1:05");
    expect(mail.text).toContain("[0:01] Assistant: How can I help?\n[1:04] Caller: My TV does not show up.");
    expect(mail.text).not.toContain("secret prompt");
    expect(mail.attachments).toHaveLength(1);
    expect(mail.attachments[0]).toMatchObject({ filename: "call-call-1.wav", contentType: "audio/wav" });
  });

  it("still mails the conversation, and says where the audio is, when the recording cannot be fetched", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("no", { status: 403 })));
    expect((await post(report)).status).toBe(200);
    const mail = sendMail.mock.calls[0][0];
    expect(mail.attachments).toHaveLength(0);
    expect(mail.text).toContain("could not be attached; open the call in the Vapi dashboard");
  });

  it("mails a call in which nothing was said", async () => {
    await post({ ...report, artifact: {}, customer: undefined });
    const mail = sendMail.mock.calls[0][0];
    expect(mail.subject).toContain("hidden number");
    expect(mail.text).toContain("(Nothing was said.)");
  });

  it("rejects a wrong secret, and any request when no secret is set", async () => {
    expect((await post(report, "Bearer nope")).status).toBe(401);
    vi.stubEnv("VAPI_WEBHOOK_SECRET", "");
    expect((await post(report, "Bearer ")).status).toBe(401);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("ignores other messages, other assistants and broken bodies", async () => {
    for (const message of [
      { ...report, type: "status-update" },
      { ...report, call: { id: "x", assistantId: "another-product" } },
      "not json",
    ]) {
      expect(await (await post(message)).json()).toEqual({ ignored: true });
    }
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("answers 500 when the mail fails, so that Vapi retries", async () => {
    sendMail.mockRejectedValue(new Error("refused"));
    expect((await post(report)).status).toBe(500);
  });
});
