"use client";

import { useState, type FormEvent } from "react";

export function ApplicationForm({ position, token, email }: { position: string; token: string; email: string }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true); setStatus("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ position, token, name: form.get("name"), discord: form.get("discord"), experience: form.get("experience"), motivation: form.get("motivation"), acknowledgement: form.get("acknowledgement") === "on", website: form.get("website") }) });
      if (!response.ok) throw new Error("Could not send your application. Please try again later.");
      setStatus("Application sent. Thank you!");
      event.currentTarget.reset();
    } catch (error) { setStatus(error instanceof Error ? error.message : "Could not send your application."); }
    finally { setSending(false); }
  }
  return <form onSubmit={submit} className="space-y-5 text-ink">
    <p className="text-sm text-ink-muted">Applicant email: {email}</p>
    <label className="block text-sm font-semibold">Name or preferred name<input name="name" required maxLength={100} className="mt-2 w-full rounded-lg border border-hairline bg-black/20 p-3 text-ink" /></label>
    <label className="block text-sm font-semibold">Discord username<input name="discord" required maxLength={100} className="mt-2 w-full rounded-lg border border-hairline bg-black/20 p-3 text-ink" /></label>
    <label className="block text-sm font-semibold">Relevant experience<textarea name="experience" required maxLength={3000} rows={5} className="mt-2 w-full rounded-lg border border-hairline bg-black/20 p-3 text-ink" /></label>
    <label className="block text-sm font-semibold">Why would you like to join?<textarea name="motivation" required maxLength={3000} rows={5} className="mt-2 w-full rounded-lg border border-hairline bg-black/20 p-3 text-ink" /></label>
    <label className="sr-only">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <label className="flex gap-3 text-sm"><input type="checkbox" name="acknowledgement" required className="self-start mt-1" /><span>I understand this is a volunteer position and that I will not be paid. I agree to submit my answers to the TheySix team for review.</span></label>
    <button disabled={sending} type="submit" className="rounded-lg bg-[#99e1d9] px-6 py-3 font-bold text-black disabled:opacity-50">{sending ? "Sending…" : "Submit application"}</button>
    {status && <p role="status" className="text-sm">{status}</p>}
  </form>;
}
