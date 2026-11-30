import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { verifyApplicationLink } from "@/lib/application-links";
import { ApplicationForm } from "@/components/ApplicationForm";

export const metadata: Metadata = { title: "Volunteer application | TheySix", robots: { index: false, follow: false } };

export default function ApplyPage({ params }: { params: { position: string; token: string } }) {
  const email = verifyApplicationLink(params.position, params.token);
  if (!email) notFound();
  return <main className="shell max-w-2xl py-10 sm:py-16"><section className="glass-panel space-y-6 rounded-3xl border border-hairline p-7 sm:p-10">
    <p className="eyebrow">TheySix · Applications</p>
    <h1 className="text-3xl font-black text-ink sm:text-5xl">Apply for {params.position.replaceAll("-", " ")}</h1>
    <p className="text-ink-muted">This invitation is for {email}. Every TheySix staff position is voluntary and unpaid. Applying does not guarantee a position.</p>
    <ApplicationForm position={params.position} token={params.token} email={email} />
  </section></main>;
}
