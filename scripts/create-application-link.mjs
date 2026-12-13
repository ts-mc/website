import { createCipheriv, createHash, randomBytes } from "node:crypto";

const [position, memberEmail] = process.argv.slice(2);
const secret = process.env.APPLICATION_LINK_SECRET;
if (!secret || !/^[a-z0-9-]{2,40}$/.test(position ?? "") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail ?? "")) {
  console.error("Usage: APPLICATION_LINK_SECRET=<server-secret> node scripts/create-application-link.mjs <position-slug> <member-email>");
  process.exit(1);
}
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", createHash("sha256").update(secret).digest(), iv);
const data = Buffer.from(JSON.stringify({ position, email: memberEmail.trim().toLowerCase() }));
const token = Buffer.concat([iv, cipher.update(data), cipher.final(), cipher.getAuthTag()]);
// Place the GCM authentication tag before the ciphertext to match the server decoder.
const encoded = Buffer.concat([iv, token.subarray(token.length - 16), token.subarray(12, token.length - 16)]).toString("base64url");
console.log(`https://theysix.tech/apply/${position}/${encoded}`);
