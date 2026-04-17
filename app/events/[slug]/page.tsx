import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { events, eventBySlug } from "@/lib/data";
import { RSVPForm } from "./RSVPForm";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = eventBySlug(slug);
  if (!event) notFound();

  const slotsTone =
    event.slotsLeft < 50
      ? "text-red border-red bg-red/[0.04]"
      : event.slotsLeft < 150
      ? "text-gold border-gold bg-gold-soft"
      : "text-[#107040] border-[#107040] bg-[#107040]/[0.06]";

  const typeLabel =
    event.type === "fundraiser"
      ? "Fundraiser"
      : event.type === "awareness"
      ? "Awareness Walk"
      : "Blood Drive";

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-24 px-6 bg-canvas">
        <div className="max-w-content mx-auto pt-8 text-[12px] text-muted tracking-[0.05em]">
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <span className="mx-2 text-border">→</span>
          <Link href="/#events" className="hover:text-gold transition-colors">
            Events
          </Link>
          <span className="mx-2 text-border">→</span>
          <span className="text-ink">{event.title}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="pt-8 pb-12 px-6 bg-canvas">
        <div className="max-w-content mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              {typeLabel}
            </Eyebrow>
            <h1 className="font-serif font-bold text-[clamp(36px,5.5vw,60px)] leading-[1.05] tracking-[-0.01em] mt-5">
              {event.title}
            </h1>

            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-[14px]">
              <div className="flex items-center gap-2 text-muted">
                <CalendarIcon />
                <span className="text-ink font-semibold">{event.dateFull}</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <ClockIcon />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <PinIcon />
                <span>{event.city}</span>
              </div>
            </div>

            <p className="text-muted text-[16px] mt-6 leading-[1.8]">
              {event.desc}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span
                className={`inline-flex items-center gap-2 border px-4 py-2 text-[11px] tracking-eyebrow uppercase font-semibold ${slotsTone}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {event.slots}
              </span>
              {event.ticketPrice && (
                <span className="inline-flex items-center gap-2 border border-border bg-canvas px-4 py-2 text-[11px] tracking-eyebrow uppercase font-semibold text-ink">
                  {event.ticketPrice} per seat
                </span>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <Eyebrow className="mb-3">Venue{event.venues.length > 1 ? "s" : ""}</Eyebrow>
              <ul className="space-y-1.5 text-[14px] text-muted">
                {event.venues.map((v) => (
                  <li key={v}>· {v}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="portrait-bg aspect-[4/5] relative border border-border">
              <span
                className="absolute w-2.5 h-2.5"
                style={{
                  top: "40%",
                  left: "36%",
                  background:
                    event.type === "fundraiser"
                      ? "#C9A961"
                      : event.type === "awareness"
                      ? "#107040"
                      : "#B8001F",
                  boxShadow: `0 0 20px ${
                    event.type === "fundraiser"
                      ? "rgba(201,169,97,0.6)"
                      : event.type === "awareness"
                      ? "rgba(16,112,64,0.6)"
                      : "rgba(184,0,31,0.6)"
                  }`,
                }}
                aria-hidden
              />
              <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
                [B&amp;W — {typeLabel}]
                <br />
                <span className="text-white/15 normal-case tracking-normal">
                  {event.title}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Form */}
      <section className="py-[80px] px-6 bg-canvas-warm">
        <div className="max-w-[620px] mx-auto">
          <Reveal>
            <Eyebrow tone="gold" className="mb-3">
              Registration
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(28px,3.5vw,40px)] leading-[1.1]">
              Reserve your{" "}
              <em className="italic text-gold">
                {event.type === "fundraiser"
                  ? "seat."
                  : event.type === "awareness"
                  ? "place."
                  : "slot."}
              </em>
            </h2>
            <p className="text-muted text-[15px] mt-4">
              Takes under a minute. A confirmation goes to your email and phone.
            </p>
          </Reveal>

          <RSVPForm event={event} />
        </div>
      </section>

      {/* Other events */}
      <section className="py-[120px] px-6 bg-canvas">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-12">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                More Events
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(28px,3.5vw,40px)] leading-[1.15] mt-5">
                What else is <em className="italic text-gold">coming up.</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events
              .filter((e) => e.slug !== event.slug)
              .slice(0, 3)
              .map((e) => (
                <Link
                  key={e.slug}
                  href={`/events/${e.slug}`}
                  className="group border border-border bg-canvas hover:border-gold transition-colors flex flex-col"
                >
                  <header className="bg-ink text-canvas px-7 py-6 flex items-center justify-between">
                    <span className="font-serif text-[17px] font-bold">{e.date}</span>
                    <span className="text-[10px] tracking-eyebrow uppercase font-semibold text-gold border border-gold-line px-2.5 py-1">
                      {e.tag}
                    </span>
                  </header>
                  <div className="p-7 flex flex-col flex-grow">
                    <h3 className="font-serif text-[18px] font-bold leading-[1.3] mb-3 group-hover:text-gold transition-colors">
                      {e.title}
                    </h3>
                    <p className="text-sm text-muted leading-[1.7] flex-grow">
                      {e.desc}
                    </p>
                    <span className="text-[11px] tracking-eyebrow uppercase text-gold font-semibold mt-5">
                      {e.type === "fundraiser"
                        ? "Get Tickets →"
                        : e.type === "awareness"
                        ? "Join Walk →"
                        : "Register →"}
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3" y="5" width="18" height="16" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 22s-8-7-8-13a8 8 0 0116 0c0 6-8 13-8 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
