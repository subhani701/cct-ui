"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

type Cell =
  | { kind: "type"; lines: string[]; accent?: "gold" | "red" }
  | { kind: "portrait"; caption: string; accent?: "red" | "gold" }
  | { kind: "quote"; text: string }
  | { kind: "data"; rows: [string, string][] }
  | { kind: "photo"; caption: string; accent?: "red" | "gold" };

const grid: Cell[] = [
  { kind: "type", lines: ["9.5 Lakh.", "Units."] },
  { kind: "portrait", caption: "Donor portrait — close-up, B&W" },
  {
    kind: "data",
    rows: [
      ["Blood Units", "1,20,000"],
      ["Eye Surgeries", "2,400"],
      ["Camps Held", "92"],
      ["Active Donors", "4,820"],
    ],
  },
  { kind: "quote", text: "10,000 Lives. 1 Legacy." },
  { kind: "photo", caption: "Donation camp", accent: "red" },
  { kind: "type", lines: ["2030."], accent: "gold" },
  { kind: "portrait", caption: "Beneficiary — eyes in focus, B&W" },
  { kind: "type", lines: ["100%", "Verified Impact"] },
  { kind: "photo", caption: "Megastar at a CCT event" },
];

const headlinePairs: Array<[string, string]> = [
  ["Restoring Sight.", "దృష్టిని పునరుద్ధరించడం."],
  ["Make a Difference Today.", "ఈరోజు మార్పు తెండి."],
  ["Be Part of the Legacy.", "వారసత్వంలో భాగస్వామి అవ్వండి."],
  ["Every Drop Earns a Star.", "ప్రతి చుక్క ఒక నక్షత్రాన్ని సంపాదిస్తుంది."],
];

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media & Performance"
        title={
          <>
            The Digital <em className="italic text-gold">Magazine.</em>
          </>
        }
        subtitle="Treating social media and site performance as editorial disciplines — curated, restrained, and engineered for trust."
      />

      <SocialGrid />
      <PerformanceShowcase />
      <LanguageDemo />
    </>
  );
}

function SocialGrid() {
  return (
    <section className="py-[80px] px-6 bg-canvas-warm">
      <div className="max-w-wide mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
        <Reveal>
          <div>
            <Eyebrow tone="gold" className="mb-4">
              Instagram · Feed Preview
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.1]">
              Nine posts. <em className="italic text-gold">One voice.</em>
            </h2>
            <div className="mt-10 bg-canvas-warm p-4 border border-border">
              <div className="grid grid-cols-3 gap-1.5">
                {grid.map((cell, i) => (
                  <GridCell key={i} cell={cell} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <aside className="bg-canvas border-l-[3px] border-gold p-10 lg:sticky lg:top-28">
            <Eyebrow tone="gold" className="mb-5">
              Content Rules
            </Eyebrow>
            <h3 className="font-serif font-bold text-[24px] leading-[1.2] mb-8">
              Four mandates. Zero exceptions.
            </h3>
            <ul className="space-y-6">
              {[
                [
                  "The White Border Mandate",
                  "Every post breathes. No bleed-to-edge, ever.",
                ],
                [
                  "Impact Ledger Posts",
                  "Data presented as premium editorial. Numbers earn their place.",
                ],
                [
                  "Portrait Series",
                  "Black & white only. Dignity of a gallery, never pity of a snapshot.",
                ],
                [
                  "Three Posts Per Week",
                  "Scarcity is value. The feed cannot feel algorithmic.",
                ],
              ].map(([t, d]) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="font-serif font-bold text-[22px] text-gold leading-none pt-1">
                    ·
                  </span>
                  <div>
                    <div className="font-semibold text-[15px] mb-1">{t}</div>
                    <div className="text-muted text-[13px] leading-[1.7]">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 pt-6 border-t border-border">
              <Eyebrow className="mb-3">Platforms</Eyebrow>
              <div className="flex flex-wrap gap-2">
                {["Instagram", "X (Twitter)", "LinkedIn"].map((p) => (
                  <span
                    key={p}
                    className="text-[11px] tracking-[0.12em] uppercase font-semibold bg-ink text-canvas px-3 py-1.5"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

function GridCell({ cell }: { cell: Cell }) {
  const frame = "aspect-square border-[6px] border-canvas overflow-hidden relative";

  if (cell.kind === "type") {
    return (
      <div className={`${frame} bg-canvas-warm grid place-items-center p-6 text-center`}>
        <div>
          {cell.lines.map((line, i) => (
            <div
              key={i}
              className={`font-serif leading-[1.05] ${
                cell.accent === "gold" ? "text-gold" : "text-ink"
              } ${
                i === 0
                  ? "font-bold text-[clamp(22px,3.2vw,36px)]"
                  : "font-normal text-[clamp(16px,2.4vw,26px)]"
              }`}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cell.kind === "quote") {
    return (
      <div className={`${frame} bg-canvas-warm grid place-items-center p-6 text-center`}>
        <p className="font-serif italic text-[clamp(15px,2.2vw,22px)] leading-[1.3] text-ink">
          &ldquo;{cell.text}&rdquo;
        </p>
      </div>
    );
  }

  if (cell.kind === "data") {
    return (
      <div className={`${frame} bg-canvas p-5`}>
        <div className="text-[8px] tracking-[0.2em] uppercase text-gold font-semibold mb-3">
          Impact Ledger · Q4
        </div>
        <div className="h-px bg-ink mb-3" />
        <ul className="space-y-2">
          {cell.rows.map(([k, v]) => (
            <li
              key={k}
              className="flex items-baseline justify-between text-[10px] leading-tight"
            >
              <span className="text-muted tracking-[0.04em]">{k}</span>
              <span className="font-serif font-bold text-[13px] text-ink">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // portrait or photo
  return (
    <div className={`${frame} portrait-bg`}>
      {cell.accent && (
        <span
          className="absolute w-2 h-2"
          style={{
            top: "40%",
            left: "24%",
            background: cell.accent === "red" ? "#B8001F" : "#C9A961",
            boxShadow: `0 0 14px ${
              cell.accent === "red"
                ? "rgba(184,0,31,0.6)"
                : "rgba(201,169,97,0.6)"
            }`,
          }}
          aria-hidden
        />
      )}
      <div className="absolute inset-0 grid place-items-center text-center px-3">
        <span className="text-[9px] tracking-[0.2em] uppercase text-white/25 font-semibold leading-tight">
          [B&amp;W {cell.kind}]
          <br />
          <span className="text-white/15 normal-case tracking-normal">{cell.caption}</span>
        </span>
      </div>
    </div>
  );
}

function PerformanceShowcase() {
  return (
    <section className="py-[120px] px-6 bg-canvas">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="mb-[60px]">
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Engineering
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
              Premium Is Performance,{" "}
              <em className="italic text-gold">Not Decoration.</em>
            </h2>
            <p className="text-muted text-[16px] mt-5 max-w-[640px] leading-[1.7]">
              Three engineering commitments that make the brand promise verifiable.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal>
            <PerfCard>
              <div className="font-serif font-bold text-[clamp(56px,8vw,88px)] leading-none tracking-[-0.02em] text-ink">
                95+
              </div>
              <Eyebrow tone="gold" className="mt-5">
                Blazing Speed
              </Eyebrow>
              <h3 className="font-serif font-bold text-[22px] leading-[1.2] mt-3">
                Google Lighthouse
              </h3>
              <p className="text-muted text-[13.5px] leading-[1.75] mt-4">
                Optimised for instantaneous loading even on low-bandwidth connections
                typical of rural AP &amp; Telangana.
              </p>
            </PerfCard>
          </Reveal>
          <Reveal delay={100}>
            <PerfCard>
              <div className="text-gold">
                <svg
                  width="72"
                  height="72"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  aria-hidden
                >
                  <path d="M12 2l9 4v6c0 5-4 9-9 10C7 21 3 17 3 12V6l9-4z" />
                  <path d="M8 12l3 3 5-6" />
                </svg>
              </div>
              <Eyebrow tone="gold" className="mt-5">
                Ironclad Security
              </Eyebrow>
              <h3 className="font-serif font-bold text-[22px] leading-[1.2] mt-3">
                AES-256 Encryption
              </h3>
              <p className="text-muted text-[13.5px] leading-[1.75] mt-4">
                Donor data protected by the same encryption standard used in global
                banking. PCI-DSS compliant payment flow.
              </p>
            </PerfCard>
          </Reveal>
          <Reveal delay={200}>
            <PerfCard>
              <div className="font-serif font-bold text-[clamp(56px,8vw,88px)] leading-none tracking-[-0.02em] flex items-baseline gap-2">
                <span className="text-ink">A</span>
                <span className="text-gold">అ</span>
              </div>
              <Eyebrow tone="gold" className="mt-5">
                Vernacular First
              </Eyebrow>
              <h3 className="font-serif font-bold text-[22px] leading-[1.2] mt-3">
                Telugu Toggle Engine
              </h3>
              <p className="text-muted text-[13.5px] leading-[1.75] mt-4">
                Seamless English to Telugu switching without breaking the design grid.
                Every page. Every form. Every CTA.
              </p>
            </PerfCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PerfCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-canvas-warm p-10 border border-border h-full flex flex-col">
      {children}
    </div>
  );
}

function LanguageDemo() {
  const [lang, setLang] = useState<"en" | "te">("en");
  return (
    <section className="py-[120px] px-6 bg-ink text-canvas">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="flex items-start md:items-end justify-between flex-col md:flex-row gap-6 mb-[60px]">
            <div>
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Language Toggle
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                Every headline.{" "}
                <em className="italic text-gold">Both tongues.</em>
              </h2>
            </div>
            <div className="inline-flex border border-white/15">
              {(
                [
                  ["en", "English"],
                  ["te", "తెలుగు"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  onClick={() => setLang(k)}
                  className={`px-6 py-3 text-[11px] tracking-eyebrow uppercase font-semibold transition-colors ${
                    lang === k
                      ? "bg-gold text-ink"
                      : "text-white/60 hover:text-gold"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="space-y-4">
          {headlinePairs.map(([en, te], i) => (
            <Reveal key={en} delay={i * 60}>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_40px_1fr] gap-6 items-center bg-white/[0.04] border border-white/10 p-8">
                <div
                  className={`font-serif font-bold text-[clamp(22px,3vw,32px)] leading-[1.2] transition-opacity duration-500 ${
                    lang === "en" ? "opacity-100" : "opacity-35"
                  }`}
                >
                  {en}
                </div>
                <div className="hidden md:grid place-items-center text-gold">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </div>
                <div
                  className={`font-serif font-bold text-[clamp(22px,3vw,32px)] leading-[1.2] transition-opacity duration-500 ${
                    lang === "te" ? "opacity-100" : "opacity-35"
                  }`}
                >
                  {te}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-16 text-center text-white/60 font-serif italic text-[18px] max-w-[640px] mx-auto">
            Every page, every form, every CTA — available in Telugu. No reflow. No
            broken grids. No compromise.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
