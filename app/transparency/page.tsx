import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

const pipeline = [
  {
    t: "Automated Gate",
    when: "At submission",
    checks: [
      "OTP verification on phone & email",
      "Photo upload mandatory",
      "Public social-media link required",
      "Date & impact-number validation",
    ],
  },
  {
    t: "AI Pre-Screening",
    when: "Within 1 hour",
    checks: [
      "Stock-image and duplicate detection",
      "Link validation against live posts",
      "Plausibility check (claimed impact vs. geography)",
      "Frequency limits per submitter",
    ],
  },
  {
    t: "Human Review",
    when: "CCT Team · 48–72 hrs",
    checks: [
      "Cross-reference social-media presence",
      "Phone or message the named venue",
      "Verify impact numbers with hospital / NGO",
      "Check for political or commercial motive",
    ],
  },
  {
    t: "Badge Assignment",
    when: "Final call",
    checks: [
      "Approved → public badge + archive",
      "Rejected → private note to submitter",
      "Edge cases escalated to senior team",
      "Decision log retained for audit",
    ],
  },
  {
    t: "Community Moderation",
    when: "Ongoing",
    checks: [
      "Public flag button on every story",
      "Quarterly re-audit of top-viewed stories",
      "Badge revocation with documented reason",
      "Transparent appeals process",
    ],
  },
];

const reports = [
  { t: "Annual Report 2025–26", size: "PDF · 2.4 MB" },
  { t: "Annual Report 2024–25", size: "PDF · 2.1 MB" },
  { t: "FCRA Registration Certificate", size: "PDF · 580 KB" },
  { t: "80G Exemption Certificate", size: "PDF · 420 KB" },
  { t: "Auditor's Report 2025–26", size: "PDF · 1.8 MB" },
  { t: "Governance Charter", size: "PDF · 340 KB" },
];

export default function TransparencyPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency"
        title={
          <>
            How We Keep It <em className="italic text-gold">Real.</em>
          </>
        }
        subtitle="Two decades of public trust, documented. Every impact claim auditable. Every community story reviewed before it goes live."
      />

      {/* Badge System */}
      <section className="py-[120px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[60px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Badge System
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                Two Badges.{" "}
                <em className="italic text-gold">Very Different Meanings.</em>
              </h2>
              <p className="text-muted text-[16px] mt-5 max-w-[640px] leading-[1.7]">
                When you see a badge on a story, here&apos;s exactly what it means — and what it doesn&apos;t.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <article className="bg-canvas border border-border border-t-[3px] border-t-red p-10 h-full">
                <span className="inline-flex items-center gap-2 bg-red/[0.08] text-red text-[10px] tracking-eyebrow uppercase font-semibold px-3 py-1.5 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-red" />
                  CCT Organised
                </span>
                <h3 className="font-serif font-bold text-[24px] leading-[1.2] mb-4">
                  Run directly by the Trust.
                </h3>
                <p className="text-muted text-[14px] leading-[1.75] mb-6">
                  Events, drives, and campaigns planned, staffed, and executed by CCT itself. Finances flow through the Trust&apos;s audited accounts. Outcomes reported in the Impact Ledger.
                </p>
                <div className="pt-6 border-t border-border">
                  <Eyebrow className="mb-3">What this badge guarantees</Eyebrow>
                  <ul className="space-y-2.5 text-[13px] text-muted leading-[1.7]">
                    <li>· Funds routed through CCT accounts</li>
                    <li>· Outcomes included in annual audit</li>
                    <li>· Governance board accountable</li>
                  </ul>
                </div>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="bg-canvas border border-border border-t-[3px] border-t-[#1456a8] p-10 h-full">
                <span className="inline-flex items-center gap-2 bg-[#1456a8]/[0.08] text-[#1456a8] text-[10px] tracking-eyebrow uppercase font-semibold px-3 py-1.5 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1456a8]" />
                  Community Verified
                </span>
                <h3 className="font-serif font-bold text-[24px] leading-[1.2] mb-4">
                  Fan-led, independently reviewed.
                </h3>
                <p className="text-muted text-[14px] leading-[1.75] mb-6">
                  Initiatives organised by fans or supporters, inspired by the Megastar. CCT does not manage the funds or logistics — but we review the claim, verify the impact, and publish it with a badge.
                </p>
                <div className="pt-6 border-t border-border">
                  <Eyebrow className="mb-3">What this badge does NOT mean</Eyebrow>
                  <ul className="space-y-2.5 text-[13px] text-muted leading-[1.7]">
                    <li>· Not a CCT fundraiser</li>
                    <li>· Not an endorsement of the organiser</li>
                    <li>· Not included in CCT&apos;s audited accounts</li>
                  </ul>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Verification Pipeline */}
      <section className="py-[120px] px-6 bg-canvas">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[80px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Verification Pipeline
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                Five Layers of <em className="italic text-gold">Trust.</em>
              </h2>
              <p className="text-muted text-[16px] mt-5 max-w-[640px] leading-[1.7]">
                Every community story passes through five independent checks before it
                earns a badge. Here is the full process.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {pipeline.map((p, i) => (
              <Reveal key={p.t} delay={i * 60}>
                <div className="grid grid-cols-[auto_1fr] md:grid-cols-[auto_200px_1fr] gap-6 md:gap-10 items-start bg-canvas-warm p-8 md:p-10 border border-border">
                  <div className="w-14 h-14 rounded-full border-[1.5px] border-gold grid place-items-center font-serif font-bold text-[22px] text-gold flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="col-start-2 md:col-start-2">
                    <Eyebrow tone="gold" className="mb-2">
                      {p.when}
                    </Eyebrow>
                    <h3 className="font-serif font-bold text-[22px] leading-[1.2]">
                      {p.t}
                    </h3>
                  </div>
                  <ul className="col-start-1 md:col-start-3 col-span-2 md:col-span-1 space-y-2 pt-4 md:pt-0 border-t md:border-t-0 border-border">
                    {p.checks.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-3 text-[13.5px] text-muted leading-[1.7]"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="text-gold flex-shrink-0 mt-1"
                          aria-hidden
                        >
                          <path d="M5 12l4 4 10-10" />
                        </svg>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-[80px] px-6 bg-canvas">
        <div className="max-w-content mx-auto">
          <Reveal>
            <aside className="bg-canvas-warm border-l-[3px] border-gold p-8 md:p-10">
              <Eyebrow tone="gold" className="mb-4">
                Disclaimer
              </Eyebrow>
              <p className="text-ink text-[15px] leading-[1.8]">
                Community Initiatives are independent acts of compassion inspired by
                Megastar Chiranjeevi and the work of CCT. They are{" "}
                <strong>not operated, funded, or financially audited</strong> by the
                Trust. The &ldquo;Community Verified&rdquo; badge confirms that we have
                reviewed the claim and found reasonable evidence; it does not constitute
                an endorsement of the organiser or a guarantee of future conduct. For
                anything run directly by CCT, look for the red{" "}
                <strong>&ldquo;CCT Organised&rdquo;</strong> badge.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-[120px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-[60px]">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Documents
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                Reports &amp; <em className="italic text-gold">Documentation.</em>
              </h2>
              <p className="text-muted text-[16px] mt-5 max-w-[640px] leading-[1.7]">
                Everything that underwrites the claims on this site — audited, signed, downloadable.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((r, i) => (
              <Reveal key={r.t} delay={i * 60}>
                <div
                  className="group block bg-canvas border border-border p-8 relative"
                  role="article"
                >
                  <div className="flex items-start justify-between mb-6">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      className="text-gold"
                      aria-hidden
                    >
                      <path d="M14 2H6v20h12V6l-4-4z" />
                      <path d="M14 2v4h4" />
                      <path d="M9 13h6M9 17h6" />
                    </svg>
                    <span className="text-[9px] tracking-[0.18em] uppercase text-muted-2 font-semibold bg-canvas-warm px-2 py-1 border border-border">
                      Coming Soon
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-[17px] leading-[1.3] mb-3">
                    {r.t}
                  </h3>
                  <div className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold">
                    {r.size}
                  </div>
                  <div className="mt-5 pt-5 border-t border-border">
                    <span className="text-[11px] tracking-eyebrow uppercase font-semibold text-muted-2">
                      Available on request · connect@cct.in
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
