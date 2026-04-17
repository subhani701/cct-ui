"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { campaigns, formatIndian } from "@/lib/data";

const tagClasses = {
  featured: "bg-gold-soft text-gold",
  urgent: "bg-red/[0.08] text-red",
  active: "bg-ink/[0.06] text-ink",
} as const;

function ProgressBar({ pct }: { pct: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setWidth(pct), 100);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [pct]);

  return (
    <div ref={ref} className="h-1 bg-border mb-5">
      <div
        className="h-full"
        style={{
          width: `${width}%`,
          background: "linear-gradient(90deg, #C9A961, #B8001F)",
          transition: "width 1.4s cubic-bezier(.16, 1, .3, 1)",
        }}
      />
    </div>
  );
}

function QuickDonate() {
  const [selected, setSelected] = useState<number | "custom">(1000);
  const amounts = [100, 500, 1000, 2500, 5000] as const;
  return (
    <div>
      <Eyebrow className="mb-4">Quick Donate</Eyebrow>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {amounts.map((a) => (
          <button
            key={a}
            onClick={() => setSelected(a)}
            className={`px-3 py-3.5 text-[13px] font-semibold transition-all duration-200 ease-gallery ${
              selected === a
                ? "border border-gold bg-gold-soft text-gold"
                : "border border-border bg-canvas text-ink hover:border-gold"
            }`}
          >
            ₹{a.toLocaleString("en-IN")}
          </button>
        ))}
        <button
          onClick={() => setSelected("custom")}
          className={`px-3 py-3.5 text-[13px] font-semibold transition-all duration-200 ease-gallery ${
            selected === "custom"
              ? "border border-gold bg-gold-soft text-gold"
              : "border border-border bg-canvas text-ink hover:border-gold"
          }`}
        >
          Other
        </button>
      </div>
      {selected === "custom" && (
        <input
          type="text"
          placeholder="Enter amount in ₹"
          className="w-full px-4 py-3.5 border border-border text-sm mb-4 focus:outline-none focus:border-gold"
        />
      )}
      <Link
        href="/donate"
        className="block w-full text-center py-4 bg-red text-canvas text-[12px] tracking-eyebrow uppercase font-semibold hover:bg-[#900018] transition-colors"
      >
        Contribute Securely →
      </Link>
      <div className="mt-4 text-[10px] tracking-[0.12em] uppercase text-muted text-center font-semibold">
        SSL Secured · 80G Cert · No Account · UPI / Card
      </div>
    </div>
  );
}

export function Campaigns() {
  return (
    <section className="py-[120px] px-6 bg-canvas-warm">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="mb-[72px]">
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              Active Campaigns
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.01em] mt-5">
              Every Rupee <em className="italic text-gold">Changes a Life.</em>
            </h2>
            <p className="text-muted text-[17px] mt-5 max-w-[640px]">
              Three active campaigns. Transparent ledger. Every donation tied to an
              outcome.
            </p>
          </div>
        </Reveal>

        <div id="campaigns" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {campaigns.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <article className="bg-canvas p-8 border border-border flex flex-col h-full">
                <span
                  className={`inline-block self-start text-[10px] tracking-eyebrow uppercase font-semibold px-2.5 py-1.5 mb-5 ${tagClasses[c.tagStyle]}`}
                >
                  {c.tagStyle === "featured"
                    ? "★ Featured"
                    : c.tagStyle === "urgent"
                    ? "⚡ Urgent"
                    : c.tag}
                </span>
                <Link
                  href={`/campaign/${c.slug}`}
                  className="font-serif text-[18px] font-bold leading-[1.35] mb-2.5 hover:text-gold transition-colors"
                >
                  {c.title}
                </Link>
                <p className="text-[13.5px] text-muted leading-[1.7] mb-7 flex-grow">
                  {c.desc}
                </p>
                <div className="flex justify-between text-[13px] mb-2.5">
                  <span className="font-semibold text-ink">₹{formatIndian(c.raised)}</span>
                  <span className="text-muted">of ₹{formatIndian(c.goal)}</span>
                </div>
                <ProgressBar pct={c.pct} />
                <div className="flex justify-between items-center">
                  <span className="text-[11px] tracking-[0.1em] uppercase text-muted font-semibold">
                    {c.donors.toLocaleString("en-IN")} donors
                  </span>
                  <Link
                    href={`/donate?cause=${c.slug}`}
                    className="bg-red text-canvas text-[11px] tracking-[0.12em] uppercase font-semibold px-4 py-2.5 hover:bg-[#900018] transition-colors"
                  >
                    Support This Campaign →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="bg-canvas border border-border p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <Eyebrow tone="gold" className="mb-5">
                General Fund
              </Eyebrow>
              <h3 className="font-serif text-[28px] font-bold leading-[1.2] mb-4">
                Let CCT allocate where it&apos;s needed most.
              </h3>
              <p className="text-muted text-sm leading-[1.7] mb-7">
                Give once, and we route your contribution across all three active
                campaigns in proportion to the urgency on the ground. 100% of donations
                reach programme operations; overhead is covered separately.
              </p>
              {campaigns.map((c) => (
                <div key={c.title} className="mb-4">
                  <div className="flex justify-between text-[12px] text-muted mb-1.5 font-medium">
                    <span>{c.title}</span>
                    <span>{c.pct}%</span>
                  </div>
                  <div className="h-0.5 bg-border">
                    <div className="h-full bg-gold" style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <QuickDonate />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
