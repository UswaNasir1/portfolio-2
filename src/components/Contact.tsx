"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, MapPin, type LucideIcon } from "lucide-react";
import { contact } from "@/data/content";
import { emailConfig, isContactEmailConfigured } from "@/lib/email";
import { cn } from "@/lib/utils";

const contactIcons: Record<(typeof contact.links)[number]["label"], LucideIcon> =
  {
    Email: Mail,
    LinkedIn: Linkedin,
    GitHub: Github,
    Location: MapPin,
  };

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string; // honeypot
};

const initial: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Honeypot: bots fill this; humans never see it
    if (form.company) {
      setStatus({ type: "success", message: "Message sent. Thank you!" });
      setForm(initial);
      return;
    }

    if (!form.name || !form.email || !form.message) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email, and message.",
      });
      return;
    }

    setSending(true);
    setStatus({ type: "idle", message: "" });

    try {
      if (isContactEmailConfigured) {
        // Same EmailJS payload shape as the previous CRA Contact form
        const payload = {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || "New portfolio message",
          message: form.message,
          timestamp: new Date().toISOString(),
          page_url: window.location.href,
        };

        await emailjs.send(
          emailConfig.serviceId,
          emailConfig.templateId,
          payload,
          emailConfig.publicKey,
        );

        setStatus({
          type: "success",
          message: "Message sent. I'll get back to you within 24 hours.",
        });
      } else {
        const existing = JSON.parse(
          localStorage.getItem("contact_submissions") || "[]",
        ) as unknown[];
        existing.push({ ...form, at: new Date().toISOString() });
        localStorage.setItem("contact_submissions", JSON.stringify(existing));
        setStatus({
          type: "success",
          message: "Message saved locally. (Email not configured yet.)",
        });
      }
      setForm(initial);
    } catch {
      setStatus({
        type: "error",
        message:
          "Couldn't send right now. Please try again or email me directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-y scroll-mt-24"
    >
      <div className="container-site">
        <div className="overflow-hidden rounded-[28px] border border-ink bg-ink text-white">
          <div className="grid grid-cols-1 gap-10 p-6 md:grid-cols-2 md:gap-12 md:p-10 lg:p-12">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-label text-white/55">
                {contact.number} {contact.label}
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl font-bold tracking-display text-white md:text-5xl"
              >
                {contact.heading}
              </h2>

              <ul className="mt-8 space-y-3">
                {contact.links.map((link) => {
                  const Icon = contactIcons[link.label];
                  const body = (
                    <>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-yellow">
                        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-label text-white/45">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block truncate text-base font-medium text-white">
                          {link.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={link.label}>
                      {link.href ? (
                        <a
                          href={link.href}
                          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 transition hover:border-yellow/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
                          {...(link.href.startsWith("http")
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5">
                          {body}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <form
              onSubmit={onSubmit}
              className="relative rounded-card-lg border border-white/10 bg-white/5 p-5 md:p-7"
              noValidate
            >
              {/* Honeypot — visually hidden, not sent to EmailJS */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={onChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {contact.form.fields.slice(0, 2).map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-xs font-semibold uppercase tracking-label text-ground/55"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      value={form[field.name]}
                      onChange={onChange}
                      className="w-full rounded-xl border border-transparent bg-ground px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-yellow focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              {contact.form.fields.slice(2).map((field) => (
                <div key={field.name} className="mt-4">
                  <label
                    htmlFor={field.name}
                    className="mb-2 block text-xs font-semibold uppercase tracking-label text-ground/55"
                  >
                    {field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      required={field.required}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      rows={5}
                      value={form[field.name]}
                      onChange={onChange}
                      className="w-full resize-none rounded-xl border border-transparent bg-ground px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-yellow focus:outline-none"
                    />
                  ) : (
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      value={form[field.name]}
                      onChange={onChange}
                      className="w-full rounded-xl border border-transparent bg-ground px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-yellow focus:outline-none"
                    />
                  )}
                </div>
              ))}

              {contact.form.note ? (
                <p className="mt-5 text-sm text-ground/55">{contact.form.note}</p>
              ) : null}

              <div
                role="status"
                aria-live="polite"
                className={cn(
                  "mt-3 min-h-[1.25rem] text-sm",
                  status.type === "success" && "text-yellow",
                  status.type === "error" && "text-accent",
                )}
              >
                {status.message}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Sending…" : contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
