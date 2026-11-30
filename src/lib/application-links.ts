import { createDecipheriv, createHash } from "node:crypto";

export function verifyApplicationLink(position: string, token: string): string | null {
  const secret = process.env.APPLICATION_LINK_SECRET;
  if (!secret || !/^[a-z0-9-]{2,40}$/.test(position) || !/^[A-Za-z0-9_-]{35,500}$/.test(token)) return null;
  try {
    const bytes = Buffer.from(token, "base64url");
    if (bytes.length < 29) return null;
    const decipher = createDecipheriv("aes-256-gcm", createHash("sha256").update(secret).digest(), bytes.subarray(0, 12));
    decipher.setAuthTag(bytes.subarray(12, 28));
    const payload = JSON.parse(Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString("utf8"));
    return payload.position === position && typeof payload.email === "string" && payload.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ? payload.email : null;
  } catch { return null; }
}
