import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { PinIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { events } from "@/lib/data";

export function Events() {
  return (
    <section className="py-[120px] px-6 bg-canvas">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="mb-[72px]">
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Upcoming
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.01em] mt-5">
              What&apos;s <em className="italic text-gold">Happening.</em>
            </h2>
            <p className="text-muted text-[17px] mt-5 max-w-[640px]">
              Drives, gala fundraisers, and community camps across AP &amp; Telangana.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.slice(0, 3).map((e, i) => (
            <Reveal key={e.slug} delay={i * 80}>
              <article className="border border-border bg-canvas transition-all duration-[400ms] ease-gallery hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(10,10,10,0.08)] flex flex-col">
                <header className="bg-ink text-canvas px-7 py-6 flex items-center justify-between">
                  <span className="font-serif text-[17px] font-bold">{e.date}</span>
                  <span className="text-[10px] tracking-eyebrow uppercase font-semibold text-gold border border-gold-line px-2.5 py-1">
                    {e.tag}
                  </span>
                </header>
                <div className="p-7 flex flex-col flex-grow">
                  <h3 className="font-serif text-[20px] font-bold leading-[1.3] mb-3.5">
                    {e.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[13px] text-muted mb-4">
                    <PinIcon />
                    <span>{e.loc}</span>
                  </div>
                  <p className="text-sm text-muted leading-[1.7] mb-6 flex-grow">{e.desc}</p>
                  <div className="text-[12px] text-red font-semibold tracking-[0.1em] uppercase mb-5">
                    {e.slots}
                  </div>
                  <Link
                    href={`/events/${e.slug}`}
                    className="inline-block self-start text-[12px] tracking-brand uppercase font-semibold px-5 py-3 border border-ink text-ink hover:bg-ink hover:text-canvas transition-colors"
                  >
                    {e.type === "fundraiser"
                      ? "Get Tickets →"
                      : e.type === "awareness"
                      ? "Join Walk →"
                      : "Register →"}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
