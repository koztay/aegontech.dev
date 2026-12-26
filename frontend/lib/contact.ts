export const CONTACT_LIMITS = { name: 200, email: 320, message: 5000 } as const;

/** Error text for a bad submission, or null when it is fine. */
export function contactError(body: unknown): string | null {
  const { name, email, message } = (body ?? {}) as Record<string, unknown>;
  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.trim() ||
    typeof message !== "string" || !message.trim()
  ) {
    return "Missing required fields";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Invalid email address";
  if (
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    message.length > CONTACT_LIMITS.message
  ) {
    return "Message is too long";
  }
  return null;
}
