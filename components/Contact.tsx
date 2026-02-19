"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, Linkedin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { contactDetails } from "../data/siteData";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const emailHref = `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(
    contactDetails.email
  )}`;
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Partial<FormState> = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email.";
    }
    if (!form.message.trim()) nextErrors.message = "Message is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(false);
    if (validate()) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section id="contact" data-nav className="section-pad relative">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-12 h-40 w-40 rounded-full bg-accentOrange/10 blur-3xl" />
      </div>
      <div className="container-xl relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="text-center lg:text-left">
          <SectionHeader
            eyebrow="Contact"
            title="Let’s design the next efficiency leap"
            subtitle="Share your goals and current constraints. You’ll get a structured next-step plan within 48 hours."
            className="mx-auto max-w-[560px] text-center lg:mx-0 lg:text-left"
            titleClassName="hidden sm:block"
            subtitleClassName="hidden sm:block"
          />
          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href={emailHref}
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
            >
              <Mail className="mr-2 h-4 w-4" />
              Email
            </a>
            <a
              href={contactDetails.linkedin}
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="card mx-auto w-full max-w-[560px] p-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
                className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm focus:border-text/40 focus:outline-none"
                placeholder="Your full name"
              />
              {errors.name ? (
                <p className="mt-2 text-xs text-accentOrange">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
                className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm focus:border-text/40 focus:outline-none"
                placeholder="you@company.com"
              />
              {errors.email ? (
                <p className="mt-2 text-xs text-accentOrange">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, message: event.target.value }))
                }
                className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm focus:border-text/40 focus:outline-none"
                placeholder="Briefly describe your goals"
              />
              {errors.message ? (
                <p className="mt-2 text-xs text-accentOrange">
                  {errors.message}
                </p>
              ) : null}
            </div>
            <button type="submit" className="btn-primary w-full">
              Send message
            </button>
            {submitted ? (
              <p className="text-sm text-muted">
                Thanks — your message is ready to go. I’ll reply shortly.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
