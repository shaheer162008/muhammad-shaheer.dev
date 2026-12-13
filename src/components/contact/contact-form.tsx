"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { PillButton, PillLink } from "@/components/ui/button";
import {
  CheckIcon,
  MailIcon,
  SendIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName || !trimmedEmail || !trimmedBrief) {
      setError("Please fill in your name, email address, and project brief.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
    toast.success("Inquiry prepared — pick Email or WhatsApp to send.");
  }

  const mailtoSubject = encodeURIComponent(
    `Project inquiry from ${name.trim() || "Portfolio visitor"}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nWhat I am building:\n${brief.trim()}`
  );
  const whatsappText = encodeURIComponent(
    `Hi Shaheer, I'm ${name.trim()} (${email.trim()}). ${brief.trim()}`
  );

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="confirmation"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="rounded-[20px] border border-[var(--accent)] bg-[var(--surface-deep)] p-7 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
              <CheckIcon className="h-4 w-4" />
            </span>
            <p className="font-mono-label">INQUIRY READY TO SEND</p>
          </div>

          <h2 className="mt-4 font-display text-[24px] font-semibold tracking-[-0.02em] text-[var(--text)]">
            Thanks, {name.trim()}.
          </h2>
          <p className="mt-2 text-[15px] leading-[1.65] text-[var(--text-body)]">
            This portfolio is static-hosted, so choose your preferred channel
            below to dispatch your prefilled brief directly to Muhammad Shaheer.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PillLink
              href={`mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
              variant="primary"
            >
              <MailIcon className="h-4 w-4" weight="regular" />
              <span>Open in Email Client</span>
            </PillLink>
            <PillLink
              href={`${siteConfig.whatsappUrl}?text=${whatsappText}`}
              variant="secondary"
              external
            >
              <WhatsAppIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>Send via WhatsApp</span>
            </PillLink>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-6 inline-flex min-h-[48px] items-center font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
          >
            Edit inquiry details
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-[14px] font-medium text-[var(--text-label)]"
            >
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-[48px] w-full rounded-[14px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-[14px] font-medium text-[var(--text-label)]"
            >
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-[48px] w-full rounded-[14px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-brief"
              className="mb-2 block text-[14px] font-medium text-[var(--text-label)]"
            >
              What are you building?
            </label>
            <textarea
              id="contact-brief"
              name="brief"
              rows={5}
              placeholder="A rough idea is enough"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              className="min-h-[140px] w-full resize-y rounded-[14px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3.5 text-[15px] leading-[1.6] text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          {error ? (
            <p role="alert" className="font-mono text-[12px] text-[var(--accent)]">
              {error}
            </p>
          ) : null}

          <div className="pt-1">
            <PillButton type="submit" variant="primary">
              <SendIcon className="h-4 w-4" />
              <span>Send inquiry</span>
            </PillButton>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
