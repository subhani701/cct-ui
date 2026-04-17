import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ShieldIcon } from "@/components/ui/Icon";

const bigNumbers = [
  { v: 950000, s: "+", indian: true, lbl: "Blood Units" },
  { v: 4700, s: "+", indian: true, lbl: "Lives Saved" },
  { v: 28000, s: "+", indian: true, lbl: "Active Donors" },
  { v: 320, s: "", indian: false, lbl: "Campaigns" },
];

const annualRows = [
  ["2025–26", "1,42,000", "680", "92", "4,820"],
  ["2024–25", "1,18,400", "580", "78", "4,120"],
  ["2023–24", "96,200", "490", "64", "3,510"],
  ["2022–23", "82,800", "420", "52", "2,980"],
  ["2021–22", "71,500", "360", "44", "2,540"],
];

const governance = [
  {
    t: "Audited Financial Reports",
    d: "Independent annual audit by a top-tier firm. Published in full on this site.",
    icon: FileIcon,
  },
  {
    t: "FCRA Compliance",
    d: "Approved November 2025. All foreign contributions routed through the designated SBI FCRA account.",
    icon: ShieldIconLocal,
    pill: "Approved Nov 2025",
  },
  {
    t: "80G Tax Exemption",
    d: "All domestic donations qualify for a 50% income-tax deduction under Section 80G.",
    icon: CheckIcon,
  },
  {
    t: "Governance Board",
    d: "A distinguished board of trustees oversees programme decisions, with quarterly public minutes.",
    icon: UsersIcon,
  },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact Ledger"
        title={
          <>
            Measured.<br />
            Verified. <em className="italic text-gold">Transparent.</em>
          </>
        }
        subtitle="Every number on this page is auditable. Every claim is sourced. This is how a twenty-year-old institution publishes its record."
      />

      {/* Big numbers */}
      <section className="py-20 px-6 bg-canvas">
        <div className="max-w-content mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 py-16 border-y border-border">
          {bigNumbers.map((n, i) => (
            <Reveal key={n.lbl} delay={i * 80}>
              <div>
                <div className="font-serif font-bold text-[clamp(36px,5vw,52px)] leading-none tracking-[-0.01em]">
                  <Counter target={n.v} suffix={n.s} indian={n.indian} />
                </div>
                <div className="mt-4 text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
                  {n.lbl}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Annual performance */}
      <section className="py-[120px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[60px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Annual Performance
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                Five years. <em className="italic text-gold">One ledger.</em>
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="bg-canvas border border-border overflow-x-auto">
              <table className="w-full min-w-[680px]">
                <thead>
                  <tr className="border-b-2 border-ink">
                    {["Year", "Blood Units", "Eye Surgeries", "Camps Held", "Active Donors"].map((h) => (
                      <th
                        key={h}
                        className="text-left px-8 py-5 text-[11px] font-semibold uppercase tracking-eyebrow text-ink"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {annualRows.map((row, i) => (
                    <tr
                      key={row[0]}
                      className={`${i < annualRows.length - 1 ? "border-b border-border" : ""} hover:bg-canvas-warm transition-colors`}
                    >
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`px-8 py-5 text-[14px] ${
                            j === 0 ? "font-serif font-bold text-[18px]" : "text-muted"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Governance */}
      <section className="py-[120px] px-6 bg-canvas">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[60px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Governance
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                Trust Is Built in the <em className="italic text-gold">Details.</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {governance.map((g, i) => {
              const Icon = g.icon;
              return (
                <Reveal key={g.t} delay={i * 80}>
                  <div className="bg-canvas border border-border border-l-[3px] border-l-gold p-10">
                    <Icon className="text-gold mb-5" />
                    <h3 className="font-serif font-bold text-[20px] mb-3">{g.t}</h3>
                    {g.pill && (
                      <span className="inline-block bg-gold-soft text-gold text-[10px] tracking-eyebrow uppercase font-semibold px-2.5 py-1 mb-3">
                        {g.pill}
                      </span>
                    )}
                    <p className="text-muted text-[14px] leading-[1.75]">{g.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Giving Framework */}
      <section className="py-[120px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[60px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                How to Contribute
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                Two Paths. <em className="italic text-gold">One Outcome.</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="bg-canvas border border-border p-10 h-full flex flex-col">
                <Eyebrow tone="gold" className="mb-4">
                  Online Donation
                </Eyebrow>
                <h3 className="font-serif font-bold text-[24px] mb-4">
                  Give in under sixty seconds.
                </h3>
                <p className="text-muted text-[14px] leading-[1.75] mb-8 flex-grow">
                  UPI, card, or net banking. Instant 80G receipt by email. Digital certificate within seven days. 100% of your contribution reaches programme operations.
                </p>
                <Button href="/donate" variant="red" className="self-start">
                  Donate Online →
                </Button>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="bg-canvas border border-border p-10 h-full">
                <Eyebrow tone="gold" className="mb-4">
                  Bank Transfer
                </Eyebrow>
                <h3 className="font-serif font-bold text-[24px] mb-6">
                  For CSR, HNI, and international donors.
                </h3>
                <div className="space-y-4">
                  {[
                    ["Account Name", "Chiranjeevi Charitable Trust"],
                    ["Bank", "State Bank of India"],
                    ["A/C Number", "XXXX XXXX XXXX 0198"],
                    ["IFSC", "SBIN0001234"],
                    ["FCRA A/C", "For foreign contributions — provided on request"],
                  ].map(([k, v], i) => (
                    <div
                      key={k}
                      className={`flex justify-between py-3 gap-4 ${i < 4 ? "border-b border-border" : ""}`}
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                        {k}
                      </span>
                      <span className="text-[13px] text-ink font-medium text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

// Local icons
function FileIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className}>
      <path d="M14 2H6v20h12V6l-4-4z" />
      <path d="M14 2v4h4" />
      <path d="M9 13h6M9 17h6" />
    </svg>
  );
}
function ShieldIconLocal({ className = "" }: { className?: string }) {
  return <ShieldIcon size={28} className={className} />;
}
function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12l3 3 5-6" />
    </svg>
  );
}
function UsersIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className}>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 20c0-2 2-3.5 4-3.5s3 1 3 3.5" />
    </svg>
  );
}
