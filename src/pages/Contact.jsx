import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";

import contact from "../data/contact.json";
import SEO from "../components/seo/SEO";
import HeadTrackCanvas from "../components/common/HeadTrackCanvas";

function GithubIcon({ size = 23 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 23 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ size = 23 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const contactMethods = [
    {
      label: "Email",
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : "",
      icon: Mail,
    },
    {
      label: "Phone",
      value: contact.phone,
      href: contact.phone ? `tel:${contact.phone}` : "",
      icon: Phone,
    },
    {
      label: "GitHub",
      value: "View GitHub profile",
      href: contact.github,
      icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: contact.linkedin,
      icon: LinkedinIcon,
    },
    {
      label: "Instagram",
      value: "View Instagram profile",
      href: contact.instagram,
      icon: InstagramIcon,
    },
    {
      label: "Location",
      value: contact.location,
      href: "",
      icon: MapPin,
    },
  ].filter((item) => item.value && (item.href !== "" || item.label === "Location"));

  function updateField(event) {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));

    setStatus("");
  }

  function getMessage() {
    return [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Subject: ${form.subject}`,
      "",
      form.message,
    ].join("\n");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!contact.email) {
      setStatus("Contact email is not configured yet.");
      return;
    }

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(getMessage());

    window.location.href =
      `mailto:${contact.email}?subject=${subject}&body=${body}`;

    setStatus("Your email application should open with the prepared message.");
  }

  async function copyMessage() {
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus("Complete all fields before copying.");
      return;
    }

    try {
      await navigator.clipboard.writeText(getMessage());
      setStatus("Message copied successfully.");
    } catch {
      setStatus("Unable to copy automatically. Please copy the message manually.");
    }
  }

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500";

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SEO
        title="Contact"
        description="Get in touch with Mukesh for internships, collaborations and engineering projects."
        path="/contact"
      />
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
            Let's Connect
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
            Get in Touch
          </h1>

          <p className="mt-5 text-lg leading-8 text-zinc-400">
            Have an opportunity, project idea or technology to discuss?
            I would love to connect and learn.
          </p>
        </div>

        <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-2 border-purple-400/70 bg-[#140C28] shadow-[0_0_35px_rgba(139,92,246,0.28)] md:h-44 md:w-44">
          <HeadTrackCanvas
            alt="Mukesh interactive portrait"
            zoom={1.18}
            fallbackSrc="/images/profile.webp"
          />
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <section>
          <div className="grid gap-4 sm:grid-cols-2">
            {contactMethods.map((method) => {
              const Icon = method.icon;

              const content = (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                      <Icon size={23} />
                    </div>

                    {method.href && (
                      <ArrowUpRight
                        size={18}
                        className="text-zinc-500"
                      />
                    )}
                  </div>

                  <h2 className="font-semibold text-white">
                    {method.label}
                  </h2>

                  <p className="mt-2 break-all text-sm text-zinc-400">
                    {method.value}
                  </p>
                </>
              );

              const style =
                "block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-purple-500/40";

              if (!method.href) {
                return (
                  <div key={method.label} className={style}>
                    {content}
                  </div>
                );
              }

              const external = method.href.startsWith("https://");

              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className={style}
                >
                  {content}
                </a>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-6">
            <h2 className="font-semibold text-white">
              Availability
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {contact.availability}
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-white">
            Send a Message
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            Fill in the details below to prepare your message.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm text-zinc-300"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={updateField}
                placeholder="Enter your name"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm text-zinc-300"
              >
                Your Email
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={updateField}
                placeholder="Enter your email"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm text-zinc-300"
              >
                Subject
              </label>

              <div className="mb-3 flex flex-wrap gap-2">
                {[
                  "Internship Opportunity",
                  "Project Collaboration",
                  "Technical Discussion"
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() =>
                      setForm((previous) => ({ ...previous, subject: preset }))
                    }
                    className={`rounded-full border px-3 py-1 text-xs transition ${
                      form.subject === preset
                        ? "border-purple-500 bg-purple-600 text-white"
                        : "border-white/10 bg-white/5 text-zinc-300 hover:border-purple-400"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <input
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={updateField}
                placeholder="Internship / Project / Collaboration"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm text-zinc-300"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={form.message}
                onChange={updateField}
                placeholder="Tell me about your idea..."
                className={`${inputStyle} resize-y`}
                required
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-medium text-white transition hover:bg-purple-500"
            >
              <Send size={18} />
              Prepare Email
            </button>

            <button
              type="button"
              onClick={copyMessage}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-zinc-300 transition hover:border-purple-500"
            >
              <Copy size={18} />
              Copy Message
            </button>

            {status && (
              <p
                role="status"
                className="flex items-start gap-2 text-sm text-purple-300"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0"
                />
                {status}
              </p>
            )}
          </form>
        </section>
      </div>
    </section>
  );
}
