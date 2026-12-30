"use client";
import { useRef, useState } from "react";
import { track } from "@/lib/analytics";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string; fallback: boolean };

export function ContactForm({
  endpoint,
  services,
  button,
  whatsapp,
  email,
}: {
  endpoint: string | null;
  services: string[];
  button: string;
  whatsapp: string | null;
  email: string | null;
}) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const started = useRef(false);
  const statusRef = useRef<HTMLDivElement>(null);

  const onFocus = () => {
    if (!started.current) {
      started.current = true;
      track("contact_start");
    }
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) errs.email = "Please add a valid email address.";
    if (!data.message?.trim() || data.message.trim().length < 10) errs.message = "A sentence or two about the goal helps (10+ characters).";
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    if (!endpoint) {
      setStatus({ kind: "error", message: "The form isn’t connected yet.", fallback: true });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setStatus({ kind: "sent" });
        form.reset();
        track("contact_success", { service: data.service || "unspecified" });
      } else if (body.error === "not_configured") {
        setStatus({ kind: "error", message: "The form isn’t connected to an inbox yet, so nothing was sent.", fallback: true });
      } else {
        setStatus({ kind: "error", message: "Something went wrong and the message was not sent.", fallback: true });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error — the message was not sent.", fallback: true });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const field = (name: string) => ({
    name,
    id: `cf-${name}`,
    onFocus,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-err` : undefined,
  });
  const err = (name: string) =>
    errors[name] ? (
      <span className="field__err" id={`cf-${name}-err`}>
        {errors[name]}
      </span>
    ) : null;

  if (status.kind === "sent") {
    return (
      <div className="form-card form-card--done" role="status" tabIndex={-1} ref={statusRef}>
        <p className="mono-label">Message sent</p>
        <h3>Thanks — I’ll get back to you soon.</h3>
        <p>If it’s urgent, WhatsApp is the fastest way to reach me.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input type="text" autoComplete="name" required {...field("name")} />
          {err("name")}
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" autoComplete="email" required {...field("email")} />
          {err("email")}
        </label>
      </div>
      <label className="field">
        <span>Service</span>
        <select {...field("service")} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>What do you want to improve?</span>
        <textarea rows={5} required {...field("message")} />
        {err("message")}
      </label>
      {/* honeypot */}
      <label className="hp" aria-hidden="true">
        Leave empty <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
      <button type="submit" className="btn btn--primary btn--block" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : button}
      </button>
      <div className="form-status" aria-live="polite" tabIndex={-1} ref={statusRef}>
        {status.kind === "error" ? (
          <p className="form-status__err">
            {status.message}{" "}
            {status.fallback ? (
              <>
                Please reach me directly
                {whatsapp ? (
                  <>
                    {" "}
                    on <a href={whatsapp}>WhatsApp</a>
                  </>
                ) : null}
                {email ? (
                  <>
                    {whatsapp ? " or" : ""} at <a href={`mailto:${email}`}>{email}</a>
                  </>
                ) : null}
                .
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    </form>
  );
}
