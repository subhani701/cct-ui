"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

type Status = "critical" | "low" | "sufficient";

const inventory: Array<{ type: string; status: Status; units: number }> = [
  { type: "O−", status: "critical", units: 4 },
  { type: "A−", status: "critical", units: 6 },
  { type: "B−", status: "low", units: 14 },
  { type: "AB−", status: "low", units: 9 },
  { type: "AB+", status: "low", units: 18 },
  { type: "O+", status: "sufficient", units: 62 },
  { type: "A+", status: "sufficient", units: 58 },
  { type: "B+", status: "sufficient", units: 44 },
];

const statusTheme: Record<
  Status,
  { label: string; bar: string; text: string; dot: string }
> = {
  critical: {
    label: "Critical",
    bar: "bg-red",
    text: "text-red",
    dot: "bg-red",
  },
  low: {
    label: "Low",
    bar: "bg-[#C45A00]",
    text: "text-[#C45A00]",
    dot: "bg-[#C45A00]",
  },
  sufficient: {
    label: "Sufficient",
    bar: "bg-[#107040]",
    text: "text-[#107040]",
    dot: "bg-[#107040]",
  },
};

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

const bloodGroups = ["A+", "A−", "B+", "B−", "O+", "O−", "AB+", "AB−"];

export default function EmergencyPage() {
  return (
    <>
      <BloodUrgencyBoard />
      <EmergencyRequestForm />
      <VolunteerForm />
    </>
  );
}

function BloodUrgencyBoard() {
  return (
    <section className="pt-40 pb-[80px] px-6 bg-canvas">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="block h-[2px] w-8 bg-red" />
            <Eyebrow tone="muted">Live Inventory</Eyebrow>
          </div>
          <h1 className="font-serif font-bold text-[clamp(44px,7vw,80px)] leading-[1.05] tracking-[-0.02em] mt-6">
            Right Now, <em className="italic text-red">We Need…</em>
          </h1>
          <p className="font-serif italic text-[20px] text-muted mt-3">
            రక్తం అవసరమా?
          </p>
          <p className="text-muted text-[16px] mt-5 max-w-[640px] leading-[1.7]">
            Live blood inventory across CCT partner hospitals in Andhra Pradesh &amp; Telangana.
            Updated every six hours.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-16">
          {inventory.map((b, i) => {
            const theme = statusTheme[b.status];
            const isCritical = b.status === "critical";
            return (
              <Reveal key={b.type} delay={i * 40}>
                <div className="relative bg-canvas border border-border p-6">
                  {isCritical && (
                    <span className="absolute top-3 right-3 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red" />
                    </span>
                  )}
                  <div className="font-serif font-bold text-[40px] leading-none tracking-[-0.02em]">
                    {b.type}
                  </div>
                  <div className="mt-5 h-1.5 bg-canvas-warm relative">
                    <div
                      className={`${theme.bar} h-full`}
                      style={{
                        width:
                          b.status === "critical"
                            ? "15%"
                            : b.status === "low"
                            ? "45%"
                            : "85%",
                      }}
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={`text-[10px] tracking-eyebrow uppercase font-semibold ${theme.text}`}
                    >
                      {theme.label}
                    </span>
                    <span className="text-[13px] font-semibold text-ink">
                      {b.units} units
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-10 flex flex-wrap gap-6 items-center justify-between pt-6 border-t border-border">
          <div className="flex flex-wrap gap-6">
            {(Object.keys(statusTheme) as Status[]).map((s) => {
              const t = statusTheme[s];
              return (
                <div key={s} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${t.dot}`} />
                  <span className="text-[11px] tracking-eyebrow uppercase font-semibold text-muted">
                    {t.label}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="text-[11px] tracking-[0.08em] uppercase text-muted">
            Updated every 6 hours from CCT partner hospitals
          </div>
        </div>
      </div>
    </section>
  );
}

function EmergencyRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-[100px] px-6 bg-ink text-canvas">
      <div className="max-w-[540px] mx-auto">
        {submitted ? (
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-red/20 border-[1.5px] border-red grid place-items-center text-red">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <h2 className="font-serif font-bold text-[36px] mt-8 leading-[1.1]">
              Request Received.
            </h2>
            <p className="text-white/60 text-[15px] mt-5 leading-[1.7]">
              A CCT coordinator will call you within 15 minutes to match donors. Keep your phone available.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-8 inline-block text-[12px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-1"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <>
            <Reveal>
              <Eyebrow tone="gold" className="mb-4">
                Blood Request
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1]">
                Need Blood <em className="italic text-red">Urgently?</em>
              </h2>
              <p className="text-white/60 text-[15px] mt-5 leading-[1.7]">
                Submit a request below. CCT will match you with available donors and coordinate with your hospital.
              </p>
            </Reveal>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-10 bg-canvas text-ink border-t-[3px] border-red p-8 md:p-10 space-y-5"
            >
              <Input label="Patient Name" required />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select label="Blood Group" required options={bloodGroups} />
                <Input label="Units Needed" type="number" required />
              </div>
              <Input label="Hospital Name" required />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select label="City" required options={cities} />
                <Input label="Contact Phone" type="tel" required />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-3">
                  Urgency <span className="text-red">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    ["< 6 hrs", "Immediate"],
                    ["24 hrs", "Within 24 hours"],
                    ["48 hrs", "Within 48 hours"],
                  ].map(([t, sub], i) => (
                    <label
                      key={t}
                      className="flex flex-col items-center gap-1 px-4 py-3.5 border border-border cursor-pointer hover:border-red has-[:checked]:border-red has-[:checked]:bg-red/[0.04] transition-colors"
                    >
                      <input
                        type="radio"
                        name="urgency"
                        defaultChecked={i === 0}
                        className="sr-only peer"
                        required
                      />
                      <span className="text-[12px] tracking-eyebrow uppercase font-semibold text-ink peer-checked:text-red">
                        {t}
                      </span>
                      <span className="text-[10px] text-muted">{sub}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-red text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-[#900018] transition-colors"
              >
                Submit Emergency Request →
              </button>
            </form>

            <div className="mt-8 text-center">
              <div className="text-[11px] tracking-eyebrow uppercase font-semibold text-white/45 mb-3">
                Or call directly
              </div>
              <a
                href="tel:+91104040404040"
                className="font-serif font-bold text-[32px] text-canvas hover:text-gold transition-colors"
              >
                +91 104 040 404 040
              </a>
              <div className="mt-4">
                <a
                  href="https://wa.me/911040404040"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white/80 hover:border-gold hover:text-gold text-[12px] tracking-eyebrow uppercase font-semibold transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4A11 11 0 004 19L2 22l3-1a11 11 0 0015-17zm-8 17a9 9 0 01-4.5-1.2l-.3-.2-2.5.8.8-2.4-.2-.3A9 9 0 1112 21zm5-6.7c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1l-.9 1.1c-.2.2-.3.2-.5.1a7 7 0 01-3.5-3c-.3-.5.3-.5.8-1.5l-.1-.3-.8-2c-.2-.5-.4-.4-.6-.4l-.5-.1c-.2 0-.5.1-.7.3A2.8 2.8 0 005 9.5c0 1.6 1.2 3.2 1.3 3.4.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.6-.7 1.9-1.3.2-.7.2-1.2.1-1.3l-.5-.2z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function VolunteerForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-[120px] px-6 bg-canvas-warm">
      <div className="max-w-[620px] mx-auto">
        <Reveal>
          <GoldDivider />
          <Eyebrow tone="gold" className="mt-5">
            Join the Movement
          </Eyebrow>
          <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
            Become a <em className="italic text-gold">Volunteer.</em>
          </h2>
          <p className="text-muted text-[15px] mt-5 leading-[1.7]">
            We&apos;ll alert you when your blood group is needed near your city. You choose when to respond.
          </p>
        </Reveal>

        {submitted ? (
          <div className="mt-12 bg-canvas border-t-[3px] border-gold p-10 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <h3 className="font-serif font-bold text-[28px] mt-6">
              Welcome to the <em className="italic text-gold">CCT family.</em>
            </h3>
            <p className="text-muted text-[14px] mt-4 leading-[1.7]">
              You&apos;ll receive alerts when your blood group is needed. A confirmation has been sent to your email.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-10 bg-canvas border-t-[3px] border-gold p-8 md:p-10 space-y-5"
          >
            <Input label="Full Name" required light />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Email" type="email" required light />
              <Input label="Phone" type="tel" required light />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select label="City" required options={cities} light />
              <Select label="Blood Group" required options={bloodGroups} light />
            </div>

            <CheckboxGroup
              label="Availability"
              options={["Weekdays", "Weekends", "Anytime"]}
            />
            <CheckboxGroup
              label="I want to…"
              options={[
                "Donate Blood",
                "Volunteer at Camps",
                "Help with Logistics",
                "Spread Awareness",
              ]}
            />

            <button
              type="submit"
              className="w-full py-5 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors"
            >
              Register as Volunteer →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Input({
  label,
  type = "text",
  required,
  light,
}: {
  label: string;
  type?: string;
  required?: boolean;
  light?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <input
        type={type}
        required={required}
        className={`w-full px-4 py-3.5 border border-border ${
          light ? "bg-canvas-warm" : "bg-canvas"
        } text-[14px] focus:outline-none focus:border-gold`}
      />
    </div>
  );
}

function Select({
  label,
  options,
  required,
  light,
}: {
  label: string;
  options: string[];
  required?: boolean;
  light?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <select
        required={required}
        className={`w-full px-4 py-3.5 border border-border ${
          light ? "bg-canvas-warm" : "bg-canvas"
        } text-[14px] focus:outline-none focus:border-gold`}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function CheckboxGroup({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-3">
        {label}
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="flex items-center gap-3 px-4 py-3 border border-border cursor-pointer hover:border-gold has-[:checked]:border-gold has-[:checked]:bg-gold-soft transition-colors"
          >
            <input type="checkbox" className="sr-only peer" />
            <span className="w-4 h-4 border border-border peer-checked:bg-gold peer-checked:border-gold transition-colors relative flex-shrink-0">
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
            <span className="text-[13px] text-ink">{o}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
