import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

const contributors = [
  {
    name: "Ravi Kumar",
    city: "Hyderabad",
    tier: "Megastar Donor",
    impact: "28 blood donations · estimated 84 lives saved",
    quote:
      "I give because Chiranjeevi garu showed me that real heroism has no screen.",
  },
  {
    name: "Lakshmi Narasimha",
    city: "Vijayawada",
    tier: "Legend",
    impact: "52 donations · 156 lives · 12 years of service",
    quote:
      "Every drive reminds me that we are all strangers who share the same blood, the same fight.",
  },
  {
    name: "Priya Reddy",
    city: "Guntur",
    tier: "Hero",
    impact: "18 donations + ₹50,000 contributed",
    quote:
      "Giving blood is the only kind of investment where you don't miss the return.",
  },
  {
    name: "Dr. Ramesh Babu",
    city: "Tirupati",
    tier: "Guardian",
    impact: "10 donations · rare AB− group · priority responder",
    quote:
      "When you have what the next person needs, you don't hesitate. You just show up.",
  },
  {
    name: "Sunita Devi",
    city: "Warangal",
    tier: "Guardian",
    impact: "15 donations · first woman donor in her village",
    quote: "If I can do it, so can the girl watching me.",
  },
  {
    name: "Mohammed Irfan",
    city: "Nellore",
    tier: "Hero",
    impact: "20 donations · 60 lives",
    quote:
      "My father was saved by a stranger's blood. Now I am that stranger for someone else.",
  },
];

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Recognition"
        title={
          <>
            Your Certificate of <em className="italic text-gold">Honour.</em>
          </>
        }
        subtitle="Every donor — blood or financial — receives a personalised digital certificate signed by Megastar Chiranjeevi. Here is what it looks like."
      />

      {/* Certificate mockup */}
      <section className="py-[80px] px-6 bg-canvas">
        <div className="max-w-[700px] mx-auto">
          <Reveal>
            <div className="border-2 border-gold p-4 md:p-6 bg-canvas">
              <div className="border border-gold p-8 md:p-14 text-center">
                {/* Logo seal */}
                <Image
                  src="/logo.jpg"
                  alt="CCT seal"
                  width={160}
                  height={160}
                  className="w-20 h-20 mx-auto rounded-full object-cover ring-2 ring-gold"
                />
                <div className="mt-5 text-[11px] tracking-[0.2em] uppercase text-gold font-semibold">
                  Chiranjeevi Charitable Trust
                </div>

                <GoldDivider center className="mt-6" />

                <h2 className="font-serif font-bold text-[clamp(24px,3vw,32px)] text-ink mt-6 tracking-[-0.01em]">
                  Certificate of Appreciation
                </h2>
                <p className="text-muted text-[13.5px] mt-5">
                  This is to certify that
                </p>
                <p className="font-serif italic text-gold text-[clamp(28px,4.5vw,44px)] mt-3 leading-[1.15]">
                  Ravi Kumar
                </p>
                <p className="text-muted text-[13.5px] mt-5 max-w-[520px] mx-auto leading-[1.8]">
                  has generously contributed to the mission of the Chiranjeevi Charitable Trust through blood donation, demonstrating extraordinary compassion and commitment to humanity.
                </p>

                <GoldDivider center className="mt-8" />

                <div className="grid grid-cols-2 gap-6 md:gap-10 mt-10 text-center">
                  <div>
                    <div className="h-px bg-ink mb-3" />
                    <div className="font-serif italic text-[14px] text-ink">
                      Megastar Chiranjeevi
                    </div>
                    <div className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold mt-1">
                      Founder
                    </div>
                  </div>
                  <div>
                    <div className="h-px bg-ink mb-3" />
                    <div className="font-serif italic text-[14px] text-ink">
                      Trust Secretary
                    </div>
                    <div className="text-[10px] tracking-eyebrow uppercase text-muted font-semibold mt-1">
                      CCT Administration
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex flex-col md:flex-row justify-between gap-3 text-[10px] tracking-[0.08em] uppercase text-muted font-semibold">
                  <span>Certificate ID: CCT-CERT-2026-1024</span>
                  <span>
                    Date:{" "}
                    {new Date().toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="mt-8 text-[10px] tracking-[0.15em] uppercase text-muted/70">
                  chirotrust.org · Established 1998
                </div>
              </div>
            </div>
          </Reveal>

          <p className="text-center text-[13px] text-muted mt-6">
            This is a preview. Actual certificates are personalised and emailed to donors.
          </p>
        </div>
      </section>

      {/* Exhibition */}
      <section className="py-[120px] px-6 bg-canvas-warm overflow-hidden">
        <div className="max-w-content mx-auto mb-16">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Exhibition
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
              The Gallery of <em className="italic text-gold">Compassion.</em>
            </h2>
            <p className="text-muted text-[16px] mt-5 max-w-[640px] leading-[1.7]">
              A digital exhibition honouring the individuals behind the impact. Each portrait is a story, verified and preserved.
            </p>
          </Reveal>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory -mx-6 px-6 scroll-smooth">
          {contributors.map((c, i) => (
            <Reveal key={c.name} delay={i * 40}>
              <article className="flex-shrink-0 w-[340px] md:w-[380px] bg-canvas border border-border snap-start">
                <div className="portrait-bg aspect-[4/5] relative border-b-2 border-gold">
                  <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
                    [B&amp;W Portrait]<br />
                    <span className="text-white/15 normal-case tracking-normal">
                      {c.name}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-serif font-bold text-[20px] leading-[1.15]">
                    {c.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-3 flex-wrap">
                    <span className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold">
                      {c.city}
                    </span>
                    <span className="text-border">·</span>
                    <span className="inline-block bg-gold-soft text-gold text-[10px] tracking-eyebrow uppercase font-semibold px-2 py-0.5">
                      {c.tier}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-ink mt-4 leading-[1.6]">
                    {c.impact}
                  </p>
                  <GoldDivider className="mt-6" />
                  <p className="font-serif italic text-[14px] text-muted mt-5 leading-[1.65]">
                    &ldquo;{c.quote}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="text-center mt-12 text-muted text-[14px] max-w-[560px] mx-auto">
          Every donor matters. These are just a few of the 28,000+ who make CCT&apos;s
          mission possible.
        </p>
      </section>
    </>
  );
}
