"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

type InfoItem = {
  icon: React.ReactNode;
  title: string;
  lines: string[];
  accent: "gold" | "red";
};

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 22s-8-7-8-13a8 8 0 0116 0c0 6-8 13-8 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

const info: InfoItem[] = [
  {
    icon: <PinIcon />,
    title: "Head Office",
    lines: ["Plot No. 123, Road No. 10, Jubilee Hills, Hyderabad, Telangana 500 033"],
    accent: "gold",
  },
  {
    icon: <PhoneIcon />,
    title: "Emergency Helpline",
    lines: ["+91 1800 123 4567", "24 / 7 · Toll-free"],
    accent: "red",
  },
  {
    icon: <MailIcon />,
    title: "Email Us",
    lines: ["help@cctrust.org", "connect@cctrust.org"],
    accent: "gold",
  },
  {
    icon: <ClockIcon />,
    title: "Office Hours",
    lines: ["Monday – Saturday", "9:00 AM – 6:00 PM"],
    accent: "gold",
  },
];

const socials: Array<{ label: string; href: string; icon: React.ReactNode }> = [
  {
    label: "Facebook",
    href: "https://facebook.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M14 22v-8h3l1-4h-4V7a1 1 0 011-1h3V2h-4a5 5 0 00-5 5v3H6v4h3v8z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18 2h3l-7 8 8 12h-6l-5-7-6 7H2l8-9L2 2h6l4 6z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <rect x="3" y="3" width="18" height="18" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M2 7a3 3 0 013-3h14a3 3 0 013 3v10a3 3 0 01-3 3H5a3 3 0 01-3-3V7zm8 2v6l6-3z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [refId] = useState(
    () => `CCT-MSG-2026-${Math.floor(1000 + Math.random() * 9000)}`
  );

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-12 px-6 bg-canvas text-center">
        <div className="max-w-[760px] mx-auto">
          <Reveal>
            <GoldDivider center />
            <Eyebrow tone="gold" className="mt-5">
              Contact
            </Eyebrow>
            <h1 className="font-serif font-bold text-[clamp(44px,7vw,80px)] leading-[1.05] tracking-[-0.02em] mt-6">
              Get in <em className="italic text-gold">Touch.</em>
            </h1>
            <p className="text-muted text-[17px] mt-6 max-w-[620px] mx-auto leading-[1.75]">
              Have questions or want to get involved? We would love to hear from you.
              Reach out through any of the channels below.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main */}
      <section className="pb-[120px] px-6 bg-canvas">
        <div className="max-w-content mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1fr] gap-8 lg:gap-14 items-start">
          {/* Form */}
          <Reveal>
            <div className="bg-canvas-warm border border-border p-8 md:p-12">
              <Eyebrow tone="gold" className="mb-3">
                Send us a Message
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(24px,3vw,32px)] leading-[1.15]">
                We read <em className="italic text-gold">everything.</em>
              </h2>

              {submitted ? (
                <div className="mt-10 bg-canvas border-t-[3px] border-t-gold p-6">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold flex-shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-serif font-bold text-[20px] leading-[1.2]">
                        Message received.
                      </h3>
                      <p className="text-[14px] text-muted mt-2 leading-[1.7]">
                        A CCT coordinator will respond within two working days. For
                        life-critical matters, please call the Emergency Helpline.
                      </p>
                      <p className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold mt-4">
                        Reference: <span className="text-ink">{refId}</span>
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="mt-6 text-[12px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-0.5 hover:text-ink hover:border-ink transition-colors"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-10 space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="Full Name" required />
                    <Field label="Phone Number" type="tel" />
                  </div>
                  <Field label="Email Address" type="email" required />
                  <Field label="Subject" required />
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
                      Your Message <span className="text-red">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="How can we help?"
                      className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 w-full py-5 bg-ink text-canvas text-[12px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors mt-2"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M2 12l20-9-9 20-2-9z" />
                    </svg>
                    Send Message
                  </button>
                  <p className="text-[11px] text-muted text-center mt-2">
                    Messages are read by the CCT team only. We never share your contact.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={120}>
            <div>
              {/* Info cards — 4 rows */}
              <div className="space-y-5">
                {info.map((i) => {
                  const tone =
                    i.accent === "red"
                      ? { bg: "bg-red/[0.08]", text: "text-red" }
                      : { bg: "bg-gold-soft", text: "text-gold" };
                  return (
                    <div key={i.title} className="flex items-start gap-4">
                      <span
                        className={`w-11 h-11 ${tone.bg} ${tone.text} grid place-items-center flex-shrink-0`}
                      >
                        {i.icon}
                      </span>
                      <div>
                        <h3 className="font-serif font-bold text-[16px] leading-[1.2]">
                          {i.title}
                        </h3>
                        <div className="mt-1 space-y-0.5">
                          {i.lines.map((l) => (
                            <div key={l} className="text-[13px] text-muted leading-[1.5]">
                              {l}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Map — tightened up */}
              <div className="mt-8">
                <div className="flex items-end justify-between gap-4 mb-3">
                  <Eyebrow tone="gold">Find Us</Eyebrow>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Check+Post+Hyderabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-0.5 hover:text-ink hover:border-ink transition-colors"
                  >
                    Open in Google Maps →
                  </a>
                </div>
                <div className="relative border border-border aspect-[16/10] w-full overflow-hidden">
                  <iframe
                    title="CCT Head Office location"
                    src="https://www.google.com/maps?q=Jubilee+Hills+Check+Post+Hyderabad&output=embed"
                    className="absolute inset-0 w-full h-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Social — moved below map, compact */}
              <div className="mt-6 pt-6 border-t border-border flex items-center justify-between gap-4 flex-wrap">
                <Eyebrow tone="gold">Follow Us</Eyebrow>
                <div className="flex gap-2.5">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 border border-border grid place-items-center text-muted hover:text-gold hover:border-gold transition-colors"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  type = "text",
  required,
}: {
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <input
        type={type}
        required={required}
        className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
      />
    </div>
  );
}
