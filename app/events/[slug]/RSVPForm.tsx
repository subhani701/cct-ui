"use client";

import Link from "next/link";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ShareButton } from "@/components/ui/ShareModal";
import { CCTEvent } from "@/lib/data";

const bloodGroups = ["A+", "A−", "B+", "B−", "O+", "O−", "AB+", "AB−"];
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

export function RSVPForm({ event }: { event: CCTEvent }) {
  const [submitted, setSubmitted] = useState(false);
  const [tickets, setTickets] = useState(1);
  const [recentlyDonated, setRecentlyDonated] = useState<"yes" | "no">("no");
  const [pledgeOnSite, setPledgeOnSite] = useState<"yes" | "no">("no");
  const [refId] = useState(
    () => `CCT-EVT-2026-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [city, setCity] = useState(event.city);

  const priceNum =
    event.type === "fundraiser"
      ? parseInt(event.ticketPrice?.replace(/\D/g, "") || "0", 10) * tickets
      : 0;

  if (submitted) {
    return (
      <div className="mt-10 bg-canvas border-t-[3px] border-t-gold border border-border p-8 md:p-10">
        <div className="w-14 h-14 rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <h3 className="font-serif font-bold text-[clamp(24px,3vw,32px)] leading-[1.15] mt-6">
          You&apos;re <em className="italic text-gold">Registered!</em>
        </h3>
        <div className="mt-8 space-y-3 text-[14px]">
          {[
            ["Event", event.title],
            ["Date", event.dateFull],
            ["Time", event.time],
            ["Location", event.venues.join(" · ")],
            ["Registration ID", refId],
            ...(event.type === "fundraiser"
              ? [
                  ["Tickets", `${tickets} · Total ₹${priceNum.toLocaleString("en-IN")} (pay at venue)`] as [string, string],
                ]
              : []),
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
        <p className="text-[13px] text-muted mt-6 leading-[1.7]">
          A confirmation has been sent to your email and phone.
        </p>

        {event.type === "blood" && (
          <div className="mt-8 bg-canvas-warm border border-border p-6">
            <Eyebrow className="mb-4">Before Your Visit</Eyebrow>
            <ul className="space-y-2">
              {[
                "Drink plenty of water",
                "Eat a healthy meal — avoid fatty foods",
                "Get a good night's sleep",
                "Bring a valid photo ID (Aadhaar / PAN / DL)",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[13.5px]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-gold flex-shrink-0 mt-1"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <GoldDivider className="my-10" />

        <div className="flex flex-wrap gap-3">
          <ShareButton
            label="Share This Event"
            variant="gold"
            title={event.title}
            text={`${event.dateFull} · ${event.city}. Join me.`}
            url={`https://chirotrust.org/events/${event.slug}`}
          />
          <Link
            href="/"
            className="px-8 py-4 border border-border text-ink hover:border-gold hover:text-gold text-[13px] tracking-eyebrow uppercase font-semibold transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="mt-10 bg-canvas border-t-[3px] border-t-gold border border-border p-8 md:p-10 space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full Name" required />
        <Field label="Phone" type="tel" required />
      </div>
      <Field label="Email" type="email" required />
      <Select label="City" options={cities} value={city} onChange={setCity} />

      {event.type === "blood" && (
        <>
          <Select label="Blood Group" options={bloodGroups} required />
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-3">
              Have you donated blood in the last 3 months?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["no", "yes"] as const).map((v) => (
                <label
                  key={v}
                  className={`px-4 py-3 border text-center cursor-pointer transition-colors ${
                    recentlyDonated === v
                      ? "border-gold bg-gold-soft"
                      : "border-border bg-canvas hover:border-gold"
                  }`}
                >
                  <input
                    type="radio"
                    name="recent"
                    className="sr-only"
                    checked={recentlyDonated === v}
                    onChange={() => setRecentlyDonated(v)}
                  />
                  <span className="text-[12px] tracking-eyebrow uppercase font-semibold text-ink capitalize">
                    {v}
                  </span>
                </label>
              ))}
            </div>
            {recentlyDonated === "yes" && (
              <div className="mt-3 bg-gold-soft border-l-[3px] border-gold p-4 text-[13px] leading-[1.7]">
                You may not be eligible. A CCT coordinator will verify before the drive.
              </div>
            )}
          </div>
        </>
      )}

      {event.type === "fundraiser" && (
        <>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
              Number of Tickets <span className="text-red">*</span>
            </label>
            <input
              type="number"
              min={1}
              max={10}
              value={tickets}
              onChange={(e) =>
                setTickets(Math.max(1, Math.min(10, parseInt(e.target.value || "1", 10))))
              }
              className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
            />
          </div>
          <div className="bg-canvas-warm p-5 border border-border flex items-baseline justify-between">
            <span className="text-[11px] tracking-eyebrow uppercase text-muted font-semibold">
              Total
            </span>
            <span className="font-serif font-bold text-[24px]">
              ₹{priceNum.toLocaleString("en-IN")}
            </span>
          </div>
          <p className="text-[12px] text-muted">Payment will be collected at the venue.</p>
        </>
      )}

      {event.type === "awareness" && (
        <>
          <Field label="Number of Participants" type="number" hint="For families and groups" />
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-3">
              Would you like to pledge your eyes at the event?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["yes", "no"] as const).map((v) => (
                <label
                  key={v}
                  className={`px-4 py-3 border text-center cursor-pointer transition-colors ${
                    pledgeOnSite === v
                      ? "border-gold bg-gold-soft"
                      : "border-border bg-canvas hover:border-gold"
                  }`}
                >
                  <input
                    type="radio"
                    name="pledge"
                    className="sr-only"
                    checked={pledgeOnSite === v}
                    onChange={() => setPledgeOnSite(v)}
                  />
                  <span className="text-[12px] tracking-eyebrow uppercase font-semibold text-ink capitalize">
                    {v}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
          Any special requirements? (optional)
        </label>
        <textarea
          rows={2}
          className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
        />
      </div>

      <button
        type="submit"
        className={`w-full py-5 text-[13px] tracking-eyebrow uppercase font-semibold transition-colors ${
          event.type === "blood"
            ? "bg-ink text-canvas hover:bg-black"
            : "bg-gold text-ink hover:bg-[#b89750]"
        }`}
      >
        Confirm Registration →
      </button>
    </form>
  );
}

function Field({
  label,
  type = "text",
  required,
  hint,
}: {
  label: string;
  type?: string;
  required?: boolean;
  hint?: string;
}) {
  return (
    <div>
      <label className="flex items-baseline justify-between mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-ink">
          {label} {required && <span className="text-red">*</span>}
        </span>
        {hint && <span className="text-[10px] text-muted">{hint}</span>}
      </label>
      <input
        type={type}
        required={required}
        className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
      />
    </div>
  );
}

function Select({
  label,
  options,
  required,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  required?: boolean;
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
