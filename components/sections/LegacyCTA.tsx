import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

export function LegacyCTA() {
  return (
    <section id="donate" className="bg-ink text-canvas py-[140px] px-6 text-center">
      <div className="max-w-[760px] mx-auto">
        <Reveal>
          <GoldDivider center />
          <h2 className="font-serif font-bold text-[clamp(40px,6vw,64px)] leading-[1.1] tracking-[-0.01em] mt-8">
            Be Part of the <em className="italic text-gold">Legacy.</em>
          </h2>
          <p className="text-white/45 text-[17px] mt-6 leading-[1.7]">
            Every act of compassion multiplies — blood, funds, items, or time.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-12">
            <Button href="/give-blood" variant="red">
              Register as Blood Donor →
            </Button>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2.5 px-8 py-[15px] text-[13px] font-medium tracking-[0.05em] leading-none border border-white/15 text-canvas hover:border-gold hover:text-gold transition-all duration-[250ms] ease-gallery"
            >
              Make a Contribution →
            </Link>
            <Button href="/pledge-eyes" variant="gold">
              Pledge Your Eyes →
            </Button>
            <Button href="/donate-items" variant="outlineDark">
              Contribute Supplies →
            </Button>
          </div>
          <p className="mt-12 text-[13px] text-white/30">
            In an emergency?{" "}
            <Link
              href="/emergency"
              className="text-red hover:text-gold transition-colors border-b border-red/40 hover:border-gold pb-0.5"
            >
              Emergency Blood Request →
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
