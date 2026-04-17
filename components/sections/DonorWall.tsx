import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { donors } from "@/lib/data";

const initials = (n: string) =>
  n.split(" ").map((p) => p[0]).slice(0, 2).join("");

export function DonorWall() {
  const track = [...donors, ...donors];
  return (
    <section className="pt-[120px] pb-20 px-6 bg-canvas overflow-hidden">
      <div className="max-w-content mx-auto text-center mb-15">
        <Reveal>
          <GoldDivider center />
          <Eyebrow tone="gold" className="mt-5">
            Recognition
          </Eyebrow>
          <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] mt-5">
            The Donor <em className="italic text-gold">Wall.</em>
          </h2>
          <p className="text-muted text-[15px] mt-4">
            Every donor recognised. Every drop counted.
          </p>
        </Reveal>
      </div>
      <div className="wall-track mt-10">
        {track.map((d, i) => (
          <div
            key={`${d.name}-${i}`}
            className="min-w-[240px] bg-canvas border border-border p-6 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full border-[1.5px] border-gold grid place-items-center bg-gold-soft text-gold font-semibold text-sm flex-shrink-0">
              {initials(d.name)}
            </div>
            <div>
              <div className="font-semibold text-sm">{d.name}</div>
              <div className="text-[11px] text-muted tracking-[0.08em] uppercase mt-1 font-medium">
                {d.city} · {d.donations} donations
              </div>
              <div className="text-[10px] text-gold font-semibold tracking-brand uppercase mt-1">
                {d.tier}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
