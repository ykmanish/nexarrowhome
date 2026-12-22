"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Mail } from "lucide-react";
import { company } from "@/content/company";
import { trackLead } from "@/lib/analytics";
import { paths } from "@/lib/routes";
import EmailLink from "./EmailLink";
import { ArrowSwap, cx } from "./ui";

const field =
  "w-full rounded-2xl border border-transparent bg-mist px-4 py-3.5 text-[16px] text-ink placeholder:text-muted transition-colors duration-300 hover:bg-stone focus:border-ink focus:bg-paper focus:outline-none";

/** A pre-filled email with the same brief, for when the site cannot send it. */
function draftLink(brief) {
  const subject = `Project brief${brief.topic ? `: ${brief.topic}` : ""}${brief.company ? ` (${brief.company})` : ""}`;
  const body = `Hi Nexarrow,\n\n${brief.message}\n\nThanks,\n${brief.name}${brief.company ? `\n${brief.company}` : ""}`;
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * The project brief form. It posts to /api/contact, which emails the brief to
 * the inbox. If the site cannot send it (no mail service set up, provider
 * down, offline), the same brief opens as a pre-filled email instead, so an
 * enquiry is never lost.
 */
export default function ContactBrief({ topics, reply = "within 24 hours" }) {
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | invalid | limited | fallback
  const [brief, setBrief] = useState(null);
  // When the form appeared: a brief sent seconds after load is a bot.
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const data = {
      name: String(f.get("name") || "").trim(),
      company: String(f.get("company") || "").trim(),
      email: String(f.get("email") || "").trim(),
      message: String(f.get("message") || "").trim(),
      website: String(f.get("website") || ""),
      elapsed: shownAt.current ? Date.now() - shownAt.current : 0,
      topic,
      page: window.location.pathname,
    };
    setBrief(data);
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        trackLead({ form: "contact_brief", topic });
        setStatus("sent");
        form.reset();
        setTopic("");
        return;
      }
      const { error } = await res.json().catch(() => ({}));
      setStatus(error === "invalid" ? "invalid" : error === "rate_limited" ? "limited" : "fallback");
    } catch {
      setStatus("fallback");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-between">
        <span className="grid size-16 place-items-center rounded-full bg-accent text-accent-ink">
          <Check size={26} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-[clamp(1.8rem,2.8vw,3rem)] leading-[1.06]">
            Thank you{brief?.name ? `, ${brief.name.split(" ")[0]}` : ""}. Your brief is with us.
          </p>
          <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-ink-soft">
            We reply {reply}, usually with a few questions or a first direction. The answer goes to{" "}
            <span className="text-ink">{brief?.email}</span>.
          </p>
          <button type="button" onClick={() => setStatus("idle")} className="link-line mt-7 text-[15.5px]">
            Send another brief
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="mb-3 text-[14.5px] text-ink-soft">What do you need?</legend>
        <div className="flex flex-wrap gap-1.5">
          {[...topics, "Not sure yet"].map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="peer sr-only" />
              <span
                className={cx(
                  "inline-flex rounded-full px-4 py-2.5 text-[14.5px] leading-none transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
                  topic === t ? "bg-accent text-accent-ink" : "bg-mist text-ink hover:bg-stone",
                )}
              >
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[14.5px] text-ink-soft">Your name</span>
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[14.5px] text-ink-soft">Email for our answer</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-[14.5px] text-ink-soft">Company, if you have one</span>
        <input name="company" maxLength={120} autoComplete="organization" className={field} />
      </label>
      <label className="block">
        <span className="mb-2 block text-[14.5px] text-ink-soft">What would you like to build, improve or fix?</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          className={cx(field, "resize-y")}
          placeholder="Who it is for, what exists today, and anything you already know about budget or timing."
        />
      </label>

      {status === "invalid" && (
        <p role="alert" className="rounded-2xl bg-accent-soft px-4 py-3 text-[15px]">
          Please add your name, a valid email address and a few words about the project.
        </p>
      )}
      {status === "limited" && (
        <p role="alert" className="rounded-2xl bg-accent-soft px-4 py-3 text-[15px]">
          That is several briefs in a short time. Please wait a few minutes, or write to <EmailLink className="link-line" />.
        </p>
      )}
      {status === "fallback" && brief && (
        <div role="alert" className="rounded-2xl bg-accent-soft p-4 text-[15.5px] leading-relaxed">
          We could not send this from the website just now. Your brief is not lost: open it as a ready-written email instead.
          <a href={draftLink(brief)} className="mt-3 flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-3 text-[15px] leading-none text-paper">
            <Mail size={15} strokeWidth={1.7} aria-hidden="true" /> Open as an email
          </a>
        </div>
      )}

      <div className="flex flex-col gap-5 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={sending} className="btn btn-ink group min-w-[210px] justify-between disabled:cursor-wait disabled:opacity-60">
          <span className="relative">{sending ? "Sending" : "Send the brief"}</span>
          <ArrowSwap className="relative" />
        </button>
        <p className="max-w-[20rem] text-[13.5px] leading-relaxed text-muted">
          We use your details only to answer you. More in the{" "}
          <Link href={paths.privacy} className="link-line text-ink">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
