import { DropIcon, EyeIcon, StarIcon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

type PillarProps = {
  accent: "red" | "ink" | "gold";
  icon: React.ReactNode;
  title: string;
  body: string;
  statNum: string;
  statLbl: string;
  delay: number;
};

const accents = {
  red: { border: "border-t-red", icon: "text-red" },
  ink: { border: "border-t-ink", icon: "text-ink" },
  gold: { border: "border-t-gold", icon: "text-gold" },
} as const;

function PillarCard({ accent, icon, title, body, statNum, statLbl, delay }: PillarProps) {
  const { border, icon: iconCls } = accents[accent];
  return (
    <Reveal delay={delay}>
      <div
        className={`bg-canvas p-12 border border-border border-t-[3px] ${border} min-h-[360px] flex flex-col transition-all duration-[400ms] ease-gallery hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(10,10,10,0.06)]`}
      >
        <div className={`mb-8 ${iconCls}`}>{icon}</div>
        <h3 className="font-serif font-bold text-[24px] leading-[1.2] mb-4">{title}</h3>
        <p className="text-muted text-[15px] leading-[1.75] flex-grow">{body}</p>
        <div className="mt-8 pt-6 border-t border-border flex justify-between items-baseline">
          <span className="font-serif font-bold text-[28px]">{statNum}</span>
          <span className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold">
            {statLbl}
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export function Pillars() {
  return (
    <section className="py-[120px] px-6 bg-canvas-warm">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="mb-[72px] text-center">
            <GoldDivider center />
            <Eyebrow tone="gold" className="mt-5">
              Our Work
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.01em] mt-5">
              What We <em className="italic text-gold">Do.</em>
            </h2>
            <p className="text-muted text-[17px] mt-5 max-w-[640px] mx-auto">
              Three pillars. Decades of execution. A single standard.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PillarCard
            accent="red"
            icon={<DropIcon size={32} />}
            title="Blood Services"
            body="India's most extensive fan-driven blood collection network — camps, drives, and partner banks spanning every district of Andhra Pradesh and Telangana. Every unit traceable. Every donor recognised."
            statNum="9,50,000+"
            statLbl="Units Collected"
            delay={0}
          />
          <PillarCard
            accent="ink"
            icon={<EyeIcon size={32} />}
            title="Eye Care & Restoration"
            body="Corneal transplants, cataract surgeries, and the Eye Pledge Programme — restoring sight and, with it, independence. Our partner hospitals operate to international surgical standards."
            statNum="4,700+"
            statLbl="Lives Transformed"
            delay={80}
          />
          <PillarCard
            accent="gold"
            icon={<StarIcon size={32} />}
            title="The Future"
            body="FCRA-enabled expansion into education, disaster relief, and skill development. The institution that built AP & Telangana's blood safety net now turns to its next generation of humanitarian work."
            statNum="2026 →"
            statLbl="Next Horizon"
            delay={160}
          />
        </div>
      </div>
    </section>
  );
}
