import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { DropIcon, EyeIcon } from "@/components/ui/Icon";

type Variant = "red" | "ink" | "gold";

type Card = {
  accent: Variant;
  icon: React.ReactNode;
  title: string;
  body: string;
  stat?: string;
  cta: string;
  href: string;
  ctaVariant: Variant;
  footnote: string;
};

function BoxIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M3 7l9-4 9 4v10l-9 4-9-4V7z" />
      <path d="M3 7l9 4 9-4M12 11v10" />
    </svg>
  );
}

const cards: Card[] = [
  {
    accent: "red",
    icon: <DropIcon size={32} />,
    title: "Register as a Blood Donor",
    body: "Fill out your health profile, check eligibility, and schedule a donation at a CCT camp or partner centre near you. Takes 5 minutes.",
    stat: "9.5 Lakh units collected and counting",
    cta: "Register as Blood Donor →",
    href: "/give-blood",
    ctaVariant: "red",
    footnote: "No account needed. Walk-ins also welcome at any CCT centre.",
  },
  {
    accent: "ink",
    icon: <EyeIcon size={32} />,
    title: "Give Sight Beyond Your Lifetime",
    body: "A posthumous pledge that takes 2 minutes and costs nothing. One pledge can restore vision for two people.",
    stat: "Thousands of sights restored",
    cta: "Pledge Your Eyes →",
    href: "/pledge-eyes",
    ctaVariant: "ink",
    footnote: "Your pledge can be revoked at any time.",
  },
  {
    accent: "gold",
    icon: <BoxIcon />,
    title: "Contribute Supplies & Materials",
    body: "Not every gift has a price tag. Donate medical supplies, food, clothing, or educational materials. CCT coordinates pickup and distribution.",
    cta: "Contribute Supplies →",
    href: "/donate-items",
    ctaVariant: "gold",
    footnote: "CCT will contact you within 48 hours.",
  },
];

const accentClasses: Record<Variant, { border: string; icon: string }> = {
  red: { border: "border-t-red", icon: "text-red" },
  ink: { border: "border-t-ink", icon: "text-ink" },
  gold: { border: "border-t-gold", icon: "text-gold" },
};

const buttonClasses: Record<Variant, string> = {
  red: "bg-red text-canvas hover:bg-[#900018]",
  ink: "bg-ink text-canvas hover:bg-black",
  gold: "bg-gold text-ink hover:bg-[#b89750]",
};

export function WaysToGive() {
  return (
    <section className="py-[120px] px-6 bg-canvas">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="text-center mb-[72px]">
            <GoldDivider center />
            <Eyebrow tone="gold" className="mt-5">
              Three Paths
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.01em] mt-5">
              Three Ways to <em className="italic text-gold">Give.</em>
            </h2>
            <p className="text-muted text-[17px] mt-5 max-w-[640px] mx-auto leading-[1.7]">
              Blood, funds, or items — every form of generosity creates impact.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, i) => {
            const a = accentClasses[c.accent];
            return (
              <Reveal key={c.title} delay={i * 100}>
                <article
                  className={`bg-canvas border border-border border-t-[3px] ${a.border} p-12 h-full flex flex-col transition-all duration-[400ms] ease-gallery hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(10,10,10,0.06)]`}
                >
                  <div className={`mb-8 ${a.icon}`}>{c.icon}</div>
                  <h3 className="font-serif font-bold text-[22px] leading-[1.2] mb-4">
                    {c.title}
                  </h3>
                  <p className="text-muted text-[14.5px] leading-[1.75] mb-6 flex-grow">
                    {c.body}
                  </p>
                  {c.stat && (
                    <div className="text-[11px] tracking-eyebrow uppercase text-gold font-semibold mb-6">
                      {c.stat}
                    </div>
                  )}
                  <Link
                    href={c.href}
                    className={`inline-flex items-center justify-center px-6 py-4 text-[12px] tracking-eyebrow uppercase font-semibold transition-colors ${buttonClasses[c.ctaVariant]}`}
                  >
                    {c.cta}
                  </Link>
                  <p className="text-[12px] text-muted mt-4 leading-[1.5]">{c.footnote}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
