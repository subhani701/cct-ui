import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center px-6 pt-32 pb-20 bg-canvas">
      <div className="max-w-content mx-auto w-full">
        <Reveal>
          <div className="flex items-center gap-4">
            <GoldDivider size="sm" />
            <Eyebrow tone="muted">Chiranjeevi Charitable Trust · Est. 1998</Eyebrow>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="font-serif font-bold leading-[1.02] tracking-[-0.02em] mt-10 text-[clamp(48px,9vw,96px)]">
            <span className="block">Restoring Sight.</span>
            <span className="block italic text-gold">Restoring Dignity.</span>
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="max-w-[540px] mt-8 text-[17px] text-muted leading-[1.7]">
            For over two decades, CCT has been at the forefront of humanitarian impact
            across Andhra Pradesh and Telangana — driven by the vision of Megastar
            Chiranjeevi.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="flex flex-wrap gap-4 mt-12">
            <Button href="/donate" variant="primary">
              Contribute →
            </Button>
            <Button href="#impact" variant="outline">
              View Impact Ledger
            </Button>
          </div>
        </Reveal>

        <Reveal delay={480}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mt-20 pt-12 border-t border-border">
            <div>
              <div className="font-serif font-bold text-[42px] leading-none tracking-[-0.01em]">
                <Counter target={950000} suffix="+" indian />
              </div>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
                Blood Units Collected
              </div>
            </div>
            <div>
              <div className="font-serif font-bold text-[42px] leading-none tracking-[-0.01em]">
                <Counter target={4700} suffix="+" indian />
              </div>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
                Lives Transformed
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="font-serif font-bold text-[42px] leading-none tracking-[-0.01em]">
                <Counter target={20} suffix="+" />
              </div>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
                Years of Impact
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
