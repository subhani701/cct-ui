"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

type Category = {
  icon: React.ReactNode;
  title: string;
  desc: string;
  action?: Array<[string, string]>;
};

function MedicalIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />
    </svg>
  );
}
function BoxIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M3 7l9-4 9 4v10l-9 4-9-4V7z" />
      <path d="M3 7l9 4 9-4M12 11v10" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M12 21s-7-4.5-9-9a5.5 5.5 0 019-6 5.5 5.5 0 019 6c-2 4.5-9 9-9 9z" />
    </svg>
  );
}
function BookIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M4 5a2 2 0 012-2h13v18H6a2 2 0 01-2-2V5z" />
      <path d="M4 17h15" />
    </svg>
  );
}
function DropIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M12 2s-6 7-6 12a6 6 0 0012 0c0-5-6-12-6-12z" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  );
}

const categories: Category[] = [
  {
    icon: <MedicalIcon />,
    title: "Medical Supplies",
    desc: "Bandages, syringes, first-aid kits, wheelchairs, hearing aids, walking sticks.",
  },
  {
    icon: <BoxIcon />,
    title: "Food & Essentials",
    desc: "Non-perishable food, rice, dal, cooking oil, clean water, hygiene kits.",
  },
  {
    icon: <HeartIcon />,
    title: "Clothing & Bedding",
    desc: "Clean blankets, warm clothing, school uniforms, shoes (any size).",
  },
  {
    icon: <BookIcon />,
    title: "Educational Materials",
    desc: "Textbooks, stationery, school bags, notebooks, working laptops.",
  },
  {
    icon: <DropIcon />,
    title: "Blood & Eyes",
    desc: "The ultimate gift. Register as a blood donor or pledge your eyes.",
    action: [
      ["Give Blood →", "/give-blood"],
      ["Pledge Eyes →", "/pledge-eyes"],
    ],
  },
  {
    icon: <PhoneIcon />,
    title: "Something Else?",
    desc: "Contact CCT to discuss custom contributions or large-scale drives.",
    action: [["Contact CCT →", "mailto:connect@cct.in"]],
  },
];

const cities = [
  "Hyderabad",
  "Vijayawada",
  "Guntur",
  "Tirupati",
  "Visakhapatnam",
  "Warangal",
  "Other",
];

const types = [
  "Medical Supplies",
  "Food & Essentials",
  "Clothing & Bedding",
  "Educational Materials",
  "Other",
];

export default function DonateItemsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [refId] = useState(
    () => `CCT-IK-2026-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [handover, setHandover] = useState<"dropoff" | "pickup">("dropoff");
  const [files, setFiles] = useState<File[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);

  const addFiles = (fl: FileList | null) => {
    if (!fl) return;
    const next = [...files, ...Array.from(fl)].slice(0, 5);
    setFiles(next);
  };
  const removeFile = (i: number) => setFiles(files.filter((_, idx) => idx !== i));

  if (submitted) {
    return (
      <section className="pt-40 pb-[140px] px-6 bg-canvas min-h-screen">
        <div className="max-w-[560px] mx-auto text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </div>
          <h1 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-8">
            Contribution <em className="italic text-gold">Registered.</em>
          </h1>
          <p className="text-muted text-[15px] mt-6 leading-[1.7]">
            A CCT coordinator will contact you within 48 hours to arrange{" "}
            {handover === "dropoff" ? "drop-off details" : "pickup from your location"}.
          </p>
          <div className="mt-8 bg-canvas-warm border border-border p-5 text-[13px] text-muted">
            Reference: <strong className="text-ink">{refId}</strong>
          </div>
          <p className="font-serif italic text-[18px] text-ink mt-10">
            Thank you for giving beyond money.
          </p>
          <Link
            href="/"
            className="mt-10 inline-block px-8 py-4 border border-border text-ink hover:border-gold hover:text-gold text-[13px] tracking-eyebrow uppercase font-semibold transition-colors"
          >
            Return Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-[80px] px-6 bg-canvas">
        <div className="max-w-content mx-auto">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Giving Beyond Money
            </Eyebrow>
            <h1 className="font-serif font-bold text-[clamp(40px,6.5vw,72px)] leading-[1.05] tracking-[-0.02em] mt-6">
              Not Every Gift Has a <em className="italic text-gold">Price Tag.</em>
            </h1>
            <p className="text-muted text-[17px] mt-6 max-w-[700px] leading-[1.7]">
              Donate blankets, food, medical supplies, or educational materials. CCT coordinates collection and distribution to communities across AP &amp; Telangana.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="py-[100px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[60px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                What We Accept
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                What You Can <em className="italic text-gold">Give.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <div className="bg-canvas border border-border p-8 h-full flex flex-col">
                  <span className="text-gold mb-5">{c.icon}</span>
                  <h3 className="font-serif font-bold text-[18px] leading-[1.2] mb-3">
                    {c.title}
                  </h3>
                  <p className="text-muted text-[13px] leading-[1.7] flex-grow">
                    {c.desc}
                  </p>
                  {c.action && (
                    <div className="mt-5 pt-5 border-t border-border flex flex-wrap gap-3">
                      {c.action.map(([label, href]) => (
                        <Link
                          key={label}
                          href={href}
                          className="text-[11px] tracking-eyebrow uppercase font-semibold text-gold hover:text-ink transition-colors border-b border-gold hover:border-ink pb-0.5"
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-[120px] px-6 bg-canvas">
        <div className="max-w-[620px] mx-auto">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Register Your Contribution
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.15] mt-5">
              Tell us what you&apos;re <em className="italic text-gold">giving.</em>
            </h2>
            <p className="text-muted text-[15px] mt-4">
              No account needed. CCT will contact you within 48 hours.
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
              <Field label="Full Name" required />
              <Field label="Phone" type="tel" required />
            </div>
            <Field label="Email" type="email" required />
            <Select label="City" required options={cities} />
            <Select label="What are you donating?" required options={types} />
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
                Description <span className="text-red">*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe the items, approximate quantity, and condition"
                className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
              />
            </div>
            <Field
              label="Estimated value (₹)"
              type="number"
              hint="For 80G certificate purposes. Leave blank if unsure."
            />

            {/* Handover */}
            <div>
              <Eyebrow className="mb-3">Handover Preference</Eyebrow>
              <div className="space-y-2">
                {(
                  [
                    ["dropoff", "I'll drop off at a CCT centre"],
                    ["pickup", "Please arrange pickup from my location"],
                  ] as const
                ).map(([k, l]) => (
                  <label
                    key={k}
                    className={`flex items-start gap-3 p-5 border cursor-pointer transition-colors ${
                      handover === k
                        ? "border-gold bg-gold-soft"
                        : "border-border bg-canvas hover:border-gold"
                    }`}
                  >
                    <input
                      type="radio"
                      name="handover"
                      checked={handover === k}
                      onChange={() => setHandover(k)}
                      className="sr-only"
                    />
                    <span
                      className={`w-5 h-5 rounded-full border-[1.5px] flex-shrink-0 mt-0.5 relative ${
                        handover === k ? "border-gold" : "border-border"
                      }`}
                    >
                      {handover === k && (
                        <span className="absolute inset-1 rounded-full bg-gold" />
                      )}
                    </span>
                    <span className="flex-1">
                      <span className="font-semibold text-[14px] text-ink">{l}</span>
                      {k === "dropoff" && handover === "dropoff" && (
                        <span className="block text-[12.5px] text-muted mt-2 leading-[1.7]">
                          CCT Central Blood Bank, Banjara Hills, Hyderabad<br />
                          CCT Vijayawada Centre, Labbipet<br />
                          <em className="text-ink">Open 10 AM – 6 PM, Mon–Sat</em>
                        </span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
              {handover === "pickup" && (
                <textarea
                  required
                  rows={2}
                  placeholder="Pickup address"
                  className="w-full mt-3 px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
                />
              )}
            </div>

            {/* Photo upload */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
                Add Photos of the Items
              </label>
              <input
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                className="hidden"
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = "";
                }}
              />
              <div
                onClick={() => fileInput.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  addFiles(e.dataTransfer.files);
                }}
                className="border border-dashed border-border hover:border-gold py-10 px-6 text-center cursor-pointer transition-colors group"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="mx-auto text-muted group-hover:text-gold mb-3"
                >
                  <rect x="3" y="6" width="18" height="14" />
                  <circle cx="12" cy="13" r="3" />
                  <path d="M8 6l2-3h4l2 3" />
                </svg>
                <div className="font-semibold text-[14px] text-ink">
                  Add photos of the items
                </div>
                <div className="text-[11px] text-muted mt-1">
                  JPG, PNG — max 20 MB · Helps CCT plan logistics · Up to 5 files
                </div>
              </div>
              {files.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {files.map((f, i) => (
                    <li
                      key={`${f.name}-${i}`}
                      className="flex items-center justify-between px-3 py-2 bg-canvas-warm border border-border text-[12.5px]"
                    >
                      <span className="truncate text-ink pr-4">
                        {f.name}{" "}
                        <span className="text-muted">
                          ({(f.size / 1024 / 1024).toFixed(2)} MB)
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFile(i)}
                        className="text-muted hover:text-red text-[18px] leading-none"
                        aria-label={`Remove ${f.name}`}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors"
            >
              Register My Contribution →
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
        {hint && <span className="text-[10px] text-muted max-w-[240px] text-right">{hint}</span>}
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
  required,
  options,
}: {
  label: string;
  required?: boolean;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <select
        required={required}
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
