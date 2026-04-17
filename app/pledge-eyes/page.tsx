"use client";

import Link from "next/link";
import { useState } from "react";
import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { ShareButton } from "@/components/ui/ShareModal";

const steps = [
  {
    t: "You Pledge",
    d: "Fill the form below. Takes 2 minutes. No medical procedure today.",
  },
  {
    t: "Live Your Life",
    d: "Nothing changes. The pledge is a future commitment — posthumous only.",
  },
  {
    t: "Eyes Are Retrieved",
    d: "Within 6 hours of passing, a trained medical team retrieves corneal tissue.",
  },
  {
    t: "Sight Is Restored",
    d: "Up to 2 recipients receive the gift of vision through corneal transplant.",
  },
];

const cities = [
  "Hyderabad",
  "Vijayawada",
  "Guntur",
  "Tirupati",
  "Visakhapatnam",
  "Warangal",
  "Nellore",
  "Kakinada",
  "Other",
];

const relationships = ["Spouse", "Parent", "Child", "Sibling", "Other"];

export default function PledgeEyesPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [kinName, setKinName] = useState("");
  const [kinRelation, setKinRelation] = useState("");
  const [pledgeId] = useState(
    () => `CCT-EP-2026-${Math.floor(1000 + Math.random() * 9000)}`
  );

  if (submitted) {
    return (
      <section className="pt-40 pb-[140px] px-6 bg-canvas">
        <div className="max-w-[640px] mx-auto text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </div>
          <h1 className="font-serif font-bold text-[clamp(36px,5vw,52px)] leading-[1.1] mt-8">
            Your Pledge Has Been <em className="italic text-gold">Registered.</em>
          </h1>
          <p className="text-muted text-[15px] mt-6 leading-[1.8]">
            You have joined thousands of pledgers who are giving sight beyond their
            lifetime.
          </p>

          <div className="mt-10 text-left bg-canvas border border-border border-t-[3px] border-t-gold p-8">
            <Eyebrow tone="gold" className="mb-5">
              Pledge Certificate
            </Eyebrow>
            <div className="space-y-3 text-[14px]">
              {[
                ["Pledge ID", pledgeId],
                ["Name", name || "—"],
                ["Next of Kin", `${kinName || "—"} (${kinRelation || "—"})`],
                ["Date Registered", new Date().toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between py-3 gap-4 border-b border-border last:border-0"
                >
                  <span className="text-muted text-[11px] tracking-[0.08em] uppercase font-semibold">
                    {k}
                  </span>
                  <span className="text-ink font-medium text-right">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[13px] text-muted mt-6">
            A pledge certificate will be emailed to{" "}
            <strong className="text-ink">{email || "your email"}</strong> within 24 hours.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <ShareButton
              label="Share Your Pledge"
              variant="gold"
              title="I just pledged my eyes with CCT"
              text="Join me — one pledge can restore vision for 2 people."
              url="https://chirotrust.org/pledge-eyes"
            />
            <Link
              href="/"
              className="px-8 py-4 border border-border text-ink hover:border-gold hover:text-gold text-[13px] tracking-eyebrow uppercase font-semibold transition-colors"
            >
              Return Home
            </Link>
          </div>

          <GoldDivider center className="mt-16 mb-8" />

          <div className="bg-canvas-warm border border-border p-6 text-left">
            <p className="text-[14px] text-ink mb-3">
              You&apos;ve pledged your eyes. Have you considered donating blood too?
            </p>
            <Link
              href="/give-blood"
              className="text-[12px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-0.5 hover:text-ink hover:border-ink transition-colors"
            >
              Register as a Blood Donor →
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-[80px] px-6 bg-canvas">
        <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 md:gap-16 items-center">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Eye Donation Initiative
            </Eyebrow>
            <h1 className="font-serif font-bold text-[clamp(40px,6.5vw,72px)] leading-[1.05] tracking-[-0.02em] mt-6">
              Give Sight <em className="italic text-gold">Beyond Your Lifetime.</em>
            </h1>
            <p className="text-muted text-[16px] mt-6 leading-[1.8]">
              A posthumous pledge that costs nothing, takes 2 minutes, and can restore vision for up to two people. Nothing changes in your life today — but everything changes in someone else&apos;s tomorrow.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-border">
              {[
                [<><Counter target={4700} suffix="+" indian /></>, "Sights Restored"],
                ["2", "Lives Per Pledge"],
                ["6 Hours", "Retrieval Window"],
              ].map(([n, l], i) => (
                <div key={i}>
                  <div className="font-serif font-bold text-[clamp(22px,3vw,28px)] leading-none">
                    {n}
                  </div>
                  <div className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold mt-2">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="relative">
              <div className="portrait-bg aspect-[4/5] border border-border overflow-hidden">
                <span
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    top: "32%",
                    left: "45%",
                    background: "#C9A961",
                    boxShadow: "0 0 28px rgba(201,169,97,0.8)",
                  }}
                  aria-hidden
                />
                <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
                  B&amp;W Portrait — Elderly recipient<br />
                  <span className="text-gold/60 tracking-normal normal-case">
                    Colour accent: golden light in the eyes
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="py-[120px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[60px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Process
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                How It <em className="italic text-gold">Works.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 80}>
                <div className="bg-canvas border border-border p-8 h-full">
                  <span className="w-12 h-12 rounded-full border-[1.5px] border-gold grid place-items-center font-serif font-bold text-[20px] text-gold mb-6">
                    {i + 1}
                  </span>
                  <h3 className="font-serif font-bold text-[18px] mb-3">{s.t}</h3>
                  <p className="text-muted text-[13.5px] leading-[1.7]">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pledge Form */}
      <section className="py-[120px] px-6 bg-canvas">
        <div className="max-w-[600px] mx-auto">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              The Pledge
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.15] mt-5">
              Take the <em className="italic text-gold">Pledge.</em>
            </h2>
            <p className="text-muted text-[15px] mt-4">
              No medical procedure today. This is a commitment for the future.
            </p>
          </Reveal>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-10 space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Full Name" required value={name} onChange={setName} />
              <Field label="Date of Birth" type="date" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Phone" type="tel" required />
              <Field label="Email" type="email" required value={email} onChange={setEmail} />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
                Address <span className="text-red">*</span>
              </label>
              <textarea
                required
                rows={2}
                className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select label="City" required options={cities} />
              <Field label="PIN Code" required />
            </div>

            <div className="h-px bg-gold/30 my-8" />

            <div>
              <Eyebrow>Next of Kin</Eyebrow>
              <p className="text-[13px] text-muted mt-2 leading-[1.7]">
                This person will be contacted by CCT&apos;s partner eye bank at the
                appropriate time.
              </p>
            </div>
            <Field label="Next of Kin Name" required value={kinName} onChange={setKinName} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Next of Kin Phone" type="tel" required />
              <Select
                label="Relationship"
                required
                options={relationships}
                value={kinRelation}
                onChange={setKinRelation}
              />
            </div>

            <div className="h-px bg-gold/30 my-8" />

            <label className="flex items-start gap-3 p-5 bg-canvas-warm border border-border cursor-pointer has-[:checked]:border-gold has-[:checked]:bg-gold-soft transition-colors">
              <input type="checkbox" required className="sr-only peer" />
              <span className="w-4 h-4 border border-border peer-checked:bg-gold peer-checked:border-gold transition-colors relative flex-shrink-0 mt-1">
                <svg
                  className="opacity-0 peer-checked:opacity-100 absolute inset-0 text-ink"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 8l3 3 7-7" />
                </svg>
              </span>
              <span className="text-[13.5px] leading-[1.7] text-ink">
                I voluntarily pledge to donate my eyes after my passing. I understand this pledge can be revoked at any time by contacting CCT. I have informed my next of kin about this decision.
              </span>
            </label>

            <p className="text-[12px] text-muted">
              This pledge is registered with CCT and partner eye banks across Andhra
              Pradesh and Telangana.
            </p>

            <button
              type="submit"
              className="w-full py-5 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors"
            >
              Register My Pledge →
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  type = "text",
  required,
  value,
  onChange,
}: {
  label: string;
  type?: string;
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value ?? undefined}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
      />
    </div>
  );
}

function Select({
  label,
  required,
  options,
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  options: string[];
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <select
        required={required}
        value={value ?? ""}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
