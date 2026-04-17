import { ClockIcon, DropIcon, EyeIcon, ShieldIcon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

type Card = { icon: React.ReactNode; num: string; lbl: string };

const cards: Card[] = [
  { icon: <DropIcon />, num: "9.5 Lakh", lbl: "Blood Units" },
  { icon: <EyeIcon />, num: "Thousands", lbl: "Sights Restored" },
  { icon: <ShieldIcon />, num: "FCRA", lbl: "Approved Nov 2025" },
  { icon: <ClockIcon />, num: "20+ Years", lbl: "Consistent Impact" },
];

export function Moment() {
  return (
    <section className="bg-ink text-canvas px-6 py-[120px]">
      <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <Reveal>
          <GoldDivider />
          <Eyebrow tone="gold" className="mt-5">
            The Inflection Point
          </Eyebrow>
          <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.01em] mt-6">
            This Is the <em className="italic text-gold">Moment.</em>
          </h2>
          <p className="text-white/60 mt-6 leading-[1.8] max-w-[460px]">
            With FCRA approval secured in November 2025, CCT is positioned for its most
            consequential chapter. International donors, the Indian diaspora, and global
            CSR partners can now contribute directly — transforming two decades of quiet
            impact into a world-facing institution.
          </p>
          <GoldDivider className="mt-10" />
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {cards.map((c, i) => (
            <Reveal key={c.lbl} delay={i * 80}>
              <div className="border border-white/10 bg-white/[0.08] p-8 min-h-[180px] flex flex-col justify-between">
                <span className="text-gold">{c.icon}</span>
                <div>
                  <div className="font-serif text-[22px] font-bold text-canvas leading-[1.2] mt-4">
                    {c.num}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-eyebrow text-white/40 mt-1.5">
                    {c.lbl}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
