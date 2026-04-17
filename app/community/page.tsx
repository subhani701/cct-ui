"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { PinIcon, StarIcon } from "@/components/ui/Icon";
import { donors } from "@/lib/data";

type Tab = "works" | "stars" | "share";

const stories = [
  {
    name: "Ravi Kumar",
    city: "Vijayawada",
    type: "Blood Drive",
    story:
      "Ravi organised a 500-person blood camp at a local engineering college — 52 units collected, all verified against CCT records.",
    impact: "52 units collected",
    verified: true,
    photo: "Crowd at a university blood camp, high-contrast monochrome",
  },
  {
    name: "Priya Reddy",
    city: "Hyderabad",
    type: "Food Relief",
    story:
      "Priya's fan club ran a community kitchen for monsoon flood relief in Charminar — 200 meals served across three days.",
    impact: "200 meals served",
    verified: true,
    photo: "Steam rising from a community kitchen, Schindler's List B&W",
  },
  {
    name: "Suresh Babu",
    city: "Guntur",
    type: "Environment",
    story:
      "Suresh led a tree-planting initiative with the Guntur fans club to commemorate CCT's birthday drive — 120 saplings planted at a school.",
    impact: "120 saplings planted",
    verified: true,
    photo: "Volunteers planting saplings at a school, B&W",
  },
  {
    name: "Lakshmi Devi",
    city: "Tirupati",
    type: "Medical Aid",
    story:
      "Lakshmi arranged a free eye-screening camp in a Tirupati village; 40 cataract cases identified for referral to CCT partner hospitals.",
    impact: "40 eye checkups organised",
    verified: false,
    photo: "Rural eye-screening camp, B&W",
  },
];

const tiers = [
  {
    n: 1,
    name: "First Drop",
    range: "1 donation",
    desc: "Your first step into a community of heroes.",
    stars: 1,
  },
  {
    n: 2,
    name: "Life Saver",
    range: "3–5 donations",
    desc: "You've given life multiple times over.",
    stars: 2,
  },
  {
    n: 3,
    name: "Guardian",
    range: "6–11 donations",
    desc: "A consistent, trusted protector of lives.",
    stars: 3,
  },
  {
    n: 4,
    name: "Hero",
    range: "12–23 donations",
    desc: "A true hero — you show up, every time.",
    stars: 4,
  },
  {
    n: 5,
    name: "Megastar",
    range: "24–47 donations",
    desc: "Named after the man himself. Rare. Honoured.",
    stars: 5,
    premium: true,
  },
  {
    n: 6,
    name: "Legend",
    range: "48+ donations",
    desc: "The highest honour CCT bestows. Immortalised.",
    stars: 6,
    premium: true,
  },
];

const initials = (name: string) =>
  name.split(" ").map((p) => p[0]).slice(0, 2).join("");

export default function CommunityPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <CommunityInner />
    </Suspense>
  );
}

function CommunityInner() {
  const params = useSearchParams();
  const initialTab = (params.get("tab") as Tab) || "works";
  const [tab, setTab] = useState<Tab>(
    ["works", "stars", "share"].includes(initialTab) ? initialTab : "works"
  );

  useEffect(() => {
    const urlTab = params.get("tab") as Tab;
    if (urlTab && ["works", "stars", "share"].includes(urlTab) && urlTab !== tab) {
      setTab(urlTab);
    }
  }, [params, tab]);

  return (
    <>
      <section className="pt-40 pb-12 px-6 bg-canvas">
        <div className="max-w-content mx-auto">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Community
            </Eyebrow>
            <h1 className="font-serif font-bold text-[clamp(44px,7vw,80px)] leading-[1.05] tracking-[-0.02em] mt-6">
              Inspired by the <em className="italic text-gold">Megastar.</em>
            </h1>
            <p className="text-muted text-[17px] mt-5 max-w-[640px] leading-[1.7]">
              Where fans turn compassion into action. Every story independently reviewed. Every number verified against CCT records.
            </p>
          </Reveal>

          {/* Tabs */}
          <div className="mt-16 flex border-b border-border overflow-x-auto">
            {(
              [
                ["works", "Good Works"],
                ["stars", "Donor Stars"],
                ["share", "Share Your Story"],
              ] as const
            ).map(([k, l]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`px-6 py-5 text-[12px] tracking-eyebrow uppercase font-semibold whitespace-nowrap transition-colors relative ${
                  tab === k ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {l}
                {tab === k && (
                  <span className="absolute inset-x-6 -bottom-px h-0.5 bg-gold" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {tab === "works" && <GoodWorks />}
      {tab === "stars" && <DonorStars />}
      {tab === "share" && <ShareStory />}
    </>
  );

  function GoodWorks() {
    return (
      <section className="py-[80px] px-6 bg-canvas">
        <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {stories.map((s, i) => (
            <Reveal key={s.name} delay={i * 80}>
              <article className="border border-border bg-canvas">
                <div className="portrait-bg aspect-[16/9] relative">
                  <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
                    [B&amp;W Photo: {s.photo}]
                  </div>
                </div>
                <div className="p-10">
                  <div
                    className={`inline-flex items-center gap-1.5 text-[10px] tracking-eyebrow uppercase font-semibold px-2.5 py-1 mb-5 ${
                      s.verified
                        ? "bg-[#1456a8]/10 text-[#1456a8]"
                        : "bg-muted/10 text-muted"
                    }`}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
                    </svg>
                    {s.verified
                      ? "Community Initiative · Verified by CCT"
                      : "Under Review"}
                  </div>
                  <Eyebrow tone="gold" className="mb-2">
                    {s.type}
                  </Eyebrow>
                  <h3 className="font-serif text-[22px] font-bold leading-[1.3] mb-2">
                    {s.name}
                  </h3>
                  <div className="flex items-center gap-2 text-[12px] text-muted mb-5">
                    <PinIcon size={12} />
                    <span>{s.city}</span>
                  </div>
                  <p className="text-[14px] text-muted leading-[1.75] mb-6">
                    {s.story}
                  </p>
                  <div className="bg-canvas-warm px-5 py-3.5 font-semibold text-[14px]">
                    Impact: <span className="text-gold">{s.impact}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    );
  }

  function DonorStars() {
    return (
      <>
        {/* Tiers hero */}
        <section className="py-[80px] px-6 bg-ink text-canvas">
          <div className="max-w-content mx-auto text-center">
            <Reveal>
              <Eyebrow tone="gold" className="mb-5 mx-auto w-fit">
                Blood Donor Recognition
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] mt-4">
                Every drop earns <em className="italic text-gold">a star.</em>
              </h2>
              <p className="text-white/60 text-[16px] mt-5 max-w-[640px] mx-auto leading-[1.7]">
                A six-tier recognition system, verified against CCT blood bank records. No gaming. No shortcuts. Just service, counted honestly.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mt-10">
                <Link
                  href="/give-blood"
                  className="px-8 py-4 bg-gold text-ink text-[12px] tracking-eyebrow uppercase font-semibold hover:bg-[#b89750] transition-colors"
                >
                  Register as Donor →
                </Link>
                <a
                  href="#tiers"
                  className="px-8 py-4 border border-white/15 text-canvas text-[12px] tracking-eyebrow uppercase font-semibold hover:border-gold hover:text-gold transition-colors"
                >
                  Check My Stars
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Tiers grid */}
        <section id="tiers" className="py-[80px] px-6 bg-canvas scroll-mt-24">
          <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 60}>
                <div
                  className={`p-10 border ${
                    t.premium
                      ? "border-gold bg-gradient-to-b from-gold-soft to-transparent"
                      : "border-border bg-canvas"
                  }`}
                >
                  <div className="flex gap-1 mb-6 text-gold">
                    {Array.from({ length: t.stars }).map((_, idx) => (
                      <StarIcon key={idx} size={18} className="fill-gold" />
                    ))}
                  </div>
                  <h3 className="font-serif font-bold text-[20px] mb-2">{t.name}</h3>
                  <div className="text-[11px] tracking-eyebrow uppercase font-semibold text-gold mb-4">
                    {t.range}
                  </div>
                  <p className="text-muted text-[14px] leading-[1.75]">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Tier perks */}
        <section className="py-[80px] px-6 bg-canvas-warm">
          <div className="max-w-content mx-auto">
            <Reveal>
              <div className="mb-[60px]">
                <GoldDivider />
                <Eyebrow tone="gold" className="mt-5">
                  Tier Perks
                </Eyebrow>
                <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-5">
                  Recognition that <em className="italic text-gold">means something.</em>
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                [
                  "Digital Badge",
                  "A shareable certificate — tier, name, count, signed.",
                ],
                [
                  "Priority Access",
                  "Hero+ tiers receive priority family blood matching in emergencies.",
                ],
                [
                  "The Wall",
                  "Megastar and Legend donors are permanently featured on the Donor Wall.",
                ],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 80}>
                  <div className="bg-canvas p-10 border border-border h-full">
                    <Eyebrow tone="gold" className="mb-4">
                      Perk {i + 1}
                    </Eyebrow>
                    <h3 className="font-serif font-bold text-[20px] mb-3">{t}</h3>
                    <p className="text-muted text-[14px] leading-[1.75]">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Sample profile card */}
        <section className="py-[100px] px-6 bg-canvas">
          <div className="max-w-content mx-auto">
            <Reveal>
              <div className="mb-[60px]">
                <GoldDivider />
                <Eyebrow tone="gold" className="mt-5">
                  Sample Profile
                </Eyebrow>
                <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-5">
                  Every donor has a <em className="italic text-gold">page.</em>
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Reveal>
                <div className="bg-canvas border border-border p-10">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-20 h-20 rounded-full border-[1.5px] border-gold bg-gold-soft grid place-items-center font-serif font-bold text-[28px] text-gold">
                      RK
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-[24px]">Ravi Kumar</h3>
                      <div className="text-[13px] text-muted mt-1">
                        Hyderabad, Telangana
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 bg-gold text-ink px-4 py-2 mb-8">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} size={12} className="fill-ink" />
                      ))}
                    </div>
                    <span className="text-[11px] tracking-eyebrow uppercase font-semibold">
                      Megastar Donor
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-6 border-y border-border">
                    {[
                      ["28", "Donations"],
                      ["84", "Lives Touched"],
                      ["9yr", "Streak"],
                    ].map(([n, l]) => (
                      <div key={l} className="text-center">
                        <div className="font-serif font-bold text-[22px]">{n}</div>
                        <div className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold mt-1">
                          {l}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6">
                    <div className="flex justify-between text-[12px] mb-2">
                      <span className="font-semibold">Progress to Legend (48)</span>
                      <span className="text-muted">58%</span>
                    </div>
                    <div className="h-1.5 bg-border">
                      <div
                        className="h-full"
                        style={{
                          width: "58%",
                          background: "linear-gradient(90deg,#C9A961,#B8001F)",
                        }}
                      />
                    </div>
                  </div>
                  <div className="mt-8">
                    <Eyebrow className="mb-3">Badges Earned</Eyebrow>
                    <div className="flex flex-wrap gap-2">
                      {["Consistent", "Night Donor", "Rare Type", "Birthday Drop"].map((b) => (
                        <span
                          key={b}
                          className="text-[10px] tracking-[0.12em] uppercase font-semibold bg-ink text-canvas px-3 py-1.5"
                        >
                          {b}
                        </span>
                      ))}
                      {["Legend", "Top 10"].map((b) => (
                        <span
                          key={b}
                          className="text-[10px] tracking-[0.12em] uppercase font-semibold bg-canvas-warm text-muted px-3 py-1.5 border border-border"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="bg-canvas border border-border p-10">
                  <Eyebrow tone="gold" className="mb-6">
                    Achievement Timeline
                  </Eyebrow>
                  <div className="relative pl-6 border-l border-border space-y-8">
                    {[
                      ["Mar 2025", "Reached Megastar Tier", "24th donation · certificate issued"],
                      ["Sep 2022", "Reached Hero Tier", "Priority access activated"],
                      ["Jan 2020", "Reached Guardian Tier", "Consistent quarterly donor"],
                      ["Apr 2016", "First Drop", "Journey begins"],
                    ].map(([date, t, d]) => (
                      <div key={date} className="relative">
                        <span className="absolute -left-[30px] top-1.5 w-3 h-3 bg-gold rounded-full border-2 border-canvas" />
                        <div className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold">
                          {date}
                        </div>
                        <h4 className="font-serif font-bold text-[17px] mt-1">{t}</h4>
                        <p className="text-[13px] text-muted mt-1">{d}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 bg-ink text-canvas p-6">
                    <Eyebrow tone="gold" className="mb-3">
                      Next Milestone
                    </Eyebrow>
                    <div className="font-serif font-bold text-[20px]">Legend — 48 donations</div>
                    <div className="text-white/60 text-[13px] mt-2 leading-[1.6]">
                      20 more donations to go. At a quarterly pace, approximately five years.
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Community donors preview */}
        <section className="py-[100px] px-6 bg-canvas-warm overflow-hidden">
          <div className="max-w-content mx-auto mb-10">
            <Reveal>
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                The Community
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-5">
                Real people. <em className="italic text-gold">Real stars.</em>
              </h2>
            </Reveal>
          </div>
          <div className="wall-track">
            {[...donors, ...donors].map((d, i) => (
              <div
                key={`${d.name}-${i}`}
                className="min-w-[240px] bg-canvas border border-border p-6 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full border-[1.5px] border-gold grid place-items-center bg-gold-soft text-gold font-semibold text-sm flex-shrink-0">
                  {initials(d.name)}
                </div>
                <div>
                  <div className="font-semibold text-sm">{d.name}</div>
                  <div className="text-[10px] text-gold font-semibold tracking-brand uppercase mt-1">
                    {d.tier}
                  </div>
                  <div className="text-[11px] text-muted mt-1">
                    {d.donations} donations
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  function ShareStory() {
    const [submitted, setSubmitted] = useState(false);

    if (submitted) {
      return (
        <section className="py-[140px] px-6 bg-canvas">
          <div className="max-w-[560px] mx-auto text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <h2 className="font-serif font-bold text-[36px] mt-8">
              Submitted for <em className="italic text-gold">Review.</em>
            </h2>
            <p className="text-muted text-[15px] mt-6 leading-[1.7]">
              The CCT team will review your submission within 48–72 hours. If verified, your story will appear on the Good Works page with a trust badge.
            </p>
          </div>
        </section>
      );
    }

    const steps = [
      ["You Submit", "Tell us what happened. Add photos or a public post link."],
      ["CCT Reviews", "Our team verifies the facts within 48–72 hours."],
      ["Goes Live", "Approved stories are published with a trust badge."],
    ];

    return (
      <section className="py-[80px] px-6 bg-canvas">
        <div className="max-w-[720px] mx-auto">
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {steps.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80}>
                <div>
                  <div className="font-serif font-bold text-[32px] text-gold mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-serif font-bold text-[17px] mb-2">{t}</h3>
                  <p className="text-muted text-[13px] leading-[1.7]">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <GoldDivider className="mb-12" />

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Your Name" required />
              <FormField label="City" required />
            </div>
            <FormField label="Phone or Email" required />
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
                Type of Act <span className="text-red">*</span>
              </label>
              <select
                required
                className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
              >
                {[
                  "Blood Drive",
                  "Fundraiser",
                  "Community Service",
                  "Awareness",
                  "Food / Relief",
                  "Environment",
                  "Education",
                  "Medical Aid",
                  "Other",
                ].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
                Tell us what happened <span className="text-red">*</span>
              </label>
              <textarea
                rows={5}
                required
                className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
              />
            </div>
            <FormField label="Impact (numbers)" hint="e.g. 50 units, 100 meals, 20 trees" />

            {/* Photo upload */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
                Add Photos or Video
              </label>
              <button
                type="button"
                onClick={() =>
                  alert("In the live version, file upload opens here.")
                }
                className="w-full border border-dashed border-border hover:border-gold py-10 px-6 text-center transition-colors group"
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
                  Add photos or video
                </div>
                <div className="text-[11px] text-muted mt-1">
                  JPG, PNG, MP4 — max 20MB · Optional but makes your story shine
                </div>
              </button>
            </div>

            <FormField
              label="Public Social Media Post Link"
              hint="Optional but helps us verify faster"
              placeholder="https://instagram.com/..."
            />

            <button
              type="submit"
              className="w-full py-5 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors"
            >
              Submit for CCT Review →
            </button>
          </form>
        </div>
      </section>
    );
  }
}

function FormField({
  label,
  required,
  hint,
  placeholder,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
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
        type="text"
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
      />
    </div>
  );
}
