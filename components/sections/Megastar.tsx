import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

export function Megastar() {
  return (
    <section className="py-[140px] px-6 bg-canvas">
      <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-12 md:gap-20 items-center">
        <Reveal>
          <GoldDivider />
          <Eyebrow tone="gold" className="mt-5">
            The Man Behind the Mission
          </Eyebrow>
          <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.01em] mt-6">
            More Than a <em className="italic text-gold">Megastar.</em>
          </h2>
          <p className="text-muted leading-[1.8] mt-6">
            For a generation of audiences, Chiranjeevi is the face of Telugu cinema. For
            millions more, he is the quiet architect of India&apos;s most enduring
            charitable trust — channelling the love of his audience into blood banks, eye
            hospitals, and community health at a scale few private institutions have
            matched.
          </p>
          <blockquote className="font-serif italic text-[20px] leading-[1.5] text-ink pl-8 border-l-2 border-gold py-8 mt-10">
            The true measure of a hero is not on screen — it is in the lives they touch
            off it.
          </blockquote>
          <div className="flex flex-wrap gap-12 mt-10">
            <Stat num="27+ Years" lbl="In Service" />
            <Stat num="9.5L+" lbl="Blood Units" />
            <Stat num="4,700+" lbl="Lives Touched" />
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="relative">
            <div
              className="portrait-bg aspect-[4/5] border border-border overflow-hidden relative"
              role="img"
              aria-label="Black and white portrait of Megastar Chiranjeevi with a single gold lapel pin in colour"
            >
              <span
                className="absolute w-2.5 h-2.5 bg-gold"
                style={{
                  top: "38%",
                  left: "22%",
                  boxShadow: "0 0 20px rgba(201, 169, 97, 0.6)",
                }}
                aria-hidden
              />
              <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
                <span>
                  B&amp;W Portrait — Megastar Chiranjeevi
                  <br />
                  <span className="text-gold/60">Colour accent: gold lapel pin</span>
                </span>
              </div>
            </div>
            <div className="mt-5 text-[11px] tracking-[0.2em] uppercase text-gold font-semibold">
              Padma Vibhushan · Actor · Humanitarian
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ num, lbl }: { num: string; lbl: string }) {
  return (
    <div className="min-w-[100px]">
      <div className="font-serif font-bold text-[24px]">{num}</div>
      <div className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold mt-1.5">
        {lbl}
      </div>
    </div>
  );
}
