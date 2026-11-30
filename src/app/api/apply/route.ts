import { NextResponse } from "next/server";
import { verifyApplicationLink } from "@/lib/application-links";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try { data = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (data.website) return NextResponse.json({ ok: true });
  const position = typeof data.position === "string" ? data.position : "";
  const email = verifyApplicationLink(position, typeof data.token === "string" ? data.token : "");
  const fields = [data.name, data.discord, data.experience, data.motivation];
  if (!email || data.acknowledgement !== true || fields.some((v, i) => typeof v !== "string" || !v.trim() || v.length > (i < 2 ? 100 : 3000))) {
    return NextResponse.json({ error: "Invalid application" }, { status: 400 });
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Mail not configured" }, { status: 503 });
  const body = `Position: ${position}\nApplicant email: ${email}\nName: ${fields[0]}\nDiscord: ${fields[1]}\n\nExperience:\n${fields[2]}\n\nMotivation:\n${fields[3]}\n\nVolunteer and unpaid acknowledgement: Yes`;
  try {
    const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: "TheySix Applications <applications@theysix.tech>", to: ["hr@theysix.tech"], reply_to: email, subject: `Volunteer application: ${position}`, text: body }) });
    if (!response.ok) throw new Error("Mail delivery failed");
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Mail delivery failed" }, { status: 502 }); }
}
