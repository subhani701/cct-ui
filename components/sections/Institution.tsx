import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

const facts: [string, string][] = [
  ["Registered", "1998, Hyderabad"],
  ["FCRA", "Approved Nov 2025"],
  ["80G", "Tax-exempt"],
  ["Operations", "AP & Telangana"],
  ["Governance", "Independent board"],
  ["Auditor", "To be disclosed"],
];

export function Institution() {
  return (
    <section className="py-[120px] px-6 bg-canvas-warm">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="mb-[72px]">
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              About CCT
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.01em] mt-5">
              The <em className="italic text-gold">Institution.</em>
            </h2>
            <p className="text-muted text-[17px] mt-5 max-w-[640px]">
              A clean, authoritative overview of CCT&apos;s history, scale, and governance.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-16 items-start">
          <Reveal>
            <div className="space-y-5">
              <p className="text-muted text-[15px] leading-[1.8]">
                Founded in Hyderabad in 1998, CCT was conceived as a response to the
                acute blood shortages then affecting Andhra Pradesh&apos;s public hospitals.
                Within a decade it had become the state&apos;s largest voluntary collection
                network.
              </p>
              <p className="text-muted text-[15px] leading-[1.8]">
                Today, CCT operates across Andhra Pradesh and Telangana through a
                partnership model — blood banks, eye hospitals, district-level health
                camps, and fan-led collection drives. Its ledger is public, its audit
                trail independent.
              </p>
              <p className="text-muted text-[15px] leading-[1.8]">
                Governance rests with a distinguished Board of Trustees and is
                independently audited each year. FCRA approval was granted in November
                2025, formally clearing the institution to accept and steward
                international contributions.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <aside className="bg-canvas p-10 border-l-[3px] border-gold">
              <Eyebrow className="mb-5">Key Facts</Eyebrow>
              {facts.map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex justify-between py-4 text-sm ${
                    i < facts.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    {k}
                  </span>
                  <span className="font-medium text-ink">{v}</span>
                </div>
              ))}
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
