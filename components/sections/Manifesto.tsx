import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

export function Manifesto() {
  return (
    <section className="py-[140px] px-6 text-center bg-canvas">
      <div className="max-w-[740px] mx-auto">
        <Reveal>
          <GoldDivider center />
          <Eyebrow tone="gold" className="mt-5">
            The Founder&apos;s Vision
          </Eyebrow>
          <p className="font-serif italic font-normal text-[clamp(28px,3.6vw,42px)] leading-[1.3] tracking-[-0.005em] my-8">
            &ldquo;Join us in creating a legacy of compassion.&rdquo;
          </p>
          <p className="text-muted leading-[1.9] mt-6">
            Founded in Hyderabad in 1998, the Chiranjeevi Charitable Trust began with a
            simple conviction: that cinema&apos;s most powerful use is the service of its
            audience. What started as a response to a blood shortage grew, over two
            decades, into one of India&apos;s most consistently impactful charitable
            institutions.
          </p>
          <p className="text-muted leading-[1.9] mt-6">
            With the Government of India&apos;s FCRA clearance in November 2025, CCT
            enters a new chapter — one of global stewardship. The mission has not
            changed. The reach has.
          </p>
          <GoldDivider center className="mt-12" />
        </Reveal>
      </div>
    </section>
  );
}
