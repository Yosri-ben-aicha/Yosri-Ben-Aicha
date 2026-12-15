"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BracketArrow } from "@/components/ui/BracketLink";
import { Label } from "@/components/ui/primitives";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import {
  limits,
  validateContact,
  type ContactField,
  type ContactStatus,
} from "@/lib/contact-schema";

type State = { status: "idle" | "sending" | ContactStatus; fields: ContactField[] };

const inputClass =
  "mt-2 block w-full rounded-[14px] border border-edge bg-card px-4 py-3 text-[1rem] text-ink shadow-card transition-[border-color,box-shadow] duration-150 placeholder:text-ink-3 hover:border-ink-3 focus-visible:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 aria-[invalid=true]:border-diff-del";

/**
 * Progressive enhancement: without JavaScript the form posts to
 * /api/contact and comes back to /contact#status. With JavaScript it posts
 * JSON and shows the result inline; if sending isn't configured it opens the
 * visitor's mail client with the message pre-filled.
 */
export function ContactForm({
  locale,
  privacyHref,
}: {
  locale: Locale;
  privacyHref: string;
}) {
  const [state, setState] = useState<State>({ status: "idle", fields: [] });
  const copy = contact.form;
  const invalid = (name: ContactField) => state.fields.includes(name);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const input = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const fields = validateContact(input);
    if (fields.length > 0) {
      setState({ status: "invalid", fields });
      form.querySelector<HTMLElement>(`[name="${fields[0]}"]`)?.focus();
      return;
    }

    setState({ status: "sending", fields: [] });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...input, website: data.get("website") ?? "", locale }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        status?: ContactStatus;
        fields?: ContactField[];
      };
      const status = body.status ?? (response.ok ? "sent" : "error");

      if (status === "sent") {
        form.reset();
      } else if (status === "unavailable") {
        const subject = encodeURIComponent(`${copy.mailSubject[locale]} · ${input.name}`);
        const mailBody = encodeURIComponent(
          `${input.message}\n\n${input.name} <${input.email}>`,
        );
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${mailBody}`;
      }
      setState({ status, fields: body.fields ?? [] });
    } catch {
      setState({ status: "error", fields: [] });
    }
  }

  const statusMessage = (() => {
    switch (state.status) {
      case "sent":
        return copy.status.sent[locale];
      case "invalid":
        return copy.status.invalid[locale];
      case "rate_limited":
        return copy.status.rateLimited[locale];
      case "unavailable":
        return copy.status.unavailable[locale];
      case "error":
      case "forbidden":
        return copy.status.error[locale];
      default:
        return "";
    }
  })();
  const showEmail = ["unavailable", "error", "forbidden", "rate_limited"].includes(
    state.status,
  );

  return (
    <form
      action="/api/contact"
      method="post"
      onSubmit={onSubmit}
      aria-labelledby="contact-form-title"
      className="relative rounded-surface bg-card p-6 shadow-card md:p-8"
    >
      <Label as="h2" id="contact-form-title">
        {copy.label[locale]}
      </Label>
      <input type="hidden" name="locale" value={locale} />

      {/* Honeypot: hidden from people and assistive tech, tempting for bots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">{copy.honeypot[locale]}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-[0.95rem] text-ink-2">
            {copy.name[locale]}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={limits.name}
            autoComplete="name"
            aria-invalid={invalid("name") || undefined}
            aria-describedby={invalid("name") ? "name-error" : undefined}
            className={inputClass}
          />
          {invalid("name") ? (
            <p id="name-error" className="mt-2 text-[0.9rem] text-diff-del">
              {copy.errors.name[locale]}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="text-[0.95rem] text-ink-2">
            {copy.email[locale]}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={limits.email}
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            aria-invalid={invalid("email") || undefined}
            aria-describedby={invalid("email") ? "email-error" : undefined}
            className={inputClass}
          />
          {invalid("email") ? (
            <p id="email-error" className="mt-2 text-[0.9rem] text-diff-del">
              {copy.errors.email[locale]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="text-[0.95rem] text-ink-2">
          {copy.message[locale]}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          minLength={limits.messageMin}
          maxLength={limits.messageMax}
          aria-invalid={invalid("message") || undefined}
          aria-describedby={
            invalid("message") ? "message-hint message-error" : "message-hint"
          }
          className={`${inputClass} resize-y`}
        />
        <p id="message-hint" className="mt-2 text-[0.85rem] text-ink-3">
          {copy.messageHint[locale]}
        </p>
        {invalid("message") ? (
          <p id="message-error" className="mt-1 text-[0.9rem] text-diff-del">
            {copy.errors.message[locale]}
          </p>
        ) : null}
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="group bracket-link inline-flex min-h-12 items-center justify-center gap-4 self-start rounded-full bg-ink px-6 text-[0.85rem] text-bg transition-colors duration-200 hover:bg-ink-2 disabled:cursor-wait disabled:opacity-70"
        >
          <span>
            {state.status === "sending" ? copy.sending[locale] : copy.submit[locale]}
          </span>
          <span className="[&_span]:text-bg">
            <BracketArrow />
          </span>
        </button>
        <p className="max-w-[40ch] text-[0.85rem] leading-relaxed text-ink-3">
          {copy.privacyNote[locale]}{" "}
          <Link
            href={privacyHref}
            className="underline underline-offset-4 hover:text-ink"
          >
            {copy.privacyLink[locale]}
          </Link>
        </p>
      </div>

      <div role="status" aria-live="polite">
        {statusMessage ? (
          <p
            className={`mt-6 rounded-[14px] px-4 py-3 text-[0.95rem] ${
              state.status === "sent"
                ? "bg-diff-add-bg text-diff-add"
                : "bg-diff-del-bg text-diff-del"
            }`}
          >
            {statusMessage}{" "}
            {showEmail ? (
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
            ) : null}
          </p>
        ) : null}
      </div>
    </form>
  );
}
