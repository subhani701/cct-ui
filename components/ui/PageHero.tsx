import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  dark?: boolean;
  center?: boolean;
};

export function PageHero({ eyebrow, title, subtitle, dark, center }: Props) {
  return (
    <section
      className={`${
        dark ? "bg-ink text-canvas" : "bg-canvas"
      } pt-40 pb-20 px-6`}
    >
      <div className={`max-w-content mx-auto ${center ? "text-center" : ""}`}>
        <Reveal>
          <GoldDivider center={center} />
          <Eyebrow tone="gold" className="mt-5">
            {eyebrow}
          </Eyebrow>
          <h1 className="font-serif font-bold text-[clamp(44px,7vw,80px)] leading-[1.05] tracking-[-0.02em] mt-6">
            {title}
          </h1>
          {subtitle && (
            <p
              className={`text-[17px] mt-6 max-w-[640px] leading-[1.7] ${
                dark ? "text-white/60" : "text-muted"
              } ${center ? "mx-auto" : ""}`}
            >
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
