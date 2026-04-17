import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { PinIcon } from "@/components/ui/Icon";
import {
  campaigns,
  campaignBySlug,
  formatIndian,
  recentContributors,
} from "@/lib/data";
import { DonateWidget } from "./DonateWidget";

export function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }));
}

const storyBySlug: Record<
  string,
  { hero: string; heroAccent: string; story: string[]; facts: [string, string][]; updates: [string, string, string][] }
> = {
  "thalassemia-fund": {
    hero: "Child receiving transfusion at hospital, calm and dignified",
    heroAccent: "Red of the blood bag tubing",
    story: [
      "Thalassemia is a genetic blood disorder that prevents the body from producing enough healthy haemoglobin. Children born with the severe form require monthly blood transfusions — for life — to survive.",
      "The Chiranjeevi Charitable Trust&apos;s Thalassemia Children&apos;s Fund currently supports 24 children enrolled at partner hospitals in Hyderabad and Vijayawada. Each session includes the transfusion itself, iron-chelation therapy to manage iron overload, and a family support component.",
      "Without consistent transfusions, the consequences are severe: chronic anaemia, growth delays, organ damage, and shortened life expectancy. This campaign exists to make sure no child in our programme ever misses a session.",
    ],
    facts: [
      ["Beneficiaries", "24 children"],
      ["Treatment", "Monthly blood transfusions"],
      ["Cost per session", "₹500"],
      ["Sessions funded to date", "1,680"],
      ["Hospitals", "Apollo Hyderabad, KGH Vijayawada"],
      ["Programme started", "January 2024"],
    ],
    updates: [
      ["April 10, 2026", "Milestone reached", "1,200 donors · 20 children covered through June 2026."],
      ["March 22, 2026", "New partner", "Apollo Hospitals Vijayawada joins as a partner hospital."],
      ["February 15, 2026", "Campaign launched", "12-month target set at ₹12,00,000."],
    ],
  },
  "platelet-separator-guntur": {
    hero: "Hospital equipment in a modern ward, B&W",
    heroAccent: "Amber of the apheresis machine indicator",
    story: [
      "A platelet separator — technically an apheresis unit — allows a single donor session to produce a therapeutic dose of platelets for patients with dengue, cancer, or trauma-related platelet depletion.",
      "Guntur District Hospital currently relies on whole-blood separation, which is slower, less concentrated, and requires multiple donors for a single therapeutic unit. A dedicated apheresis machine would transform their ability to respond to platelet crises.",
      "This campaign funds the machine, its two-year consumables contract, and training for the hospital&apos;s transfusion medicine team.",
    ],
    facts: [
      ["Equipment", "Terumo Trima Accel (or equivalent)"],
      ["Beneficiary hospital", "Guntur District Hospital"],
      ["Serves", "An estimated 140 platelet cases / year"],
      ["Cost", "₹14L equipment + ₹4L consumables"],
      ["Status", "30% funded"],
      ["Programme started", "December 2025"],
    ],
    updates: [
      ["April 8, 2026", "Vendor confirmed", "Terumo has confirmed 6-week delivery once funds are secured."],
      ["March 1, 2026", "Hospital MoU", "Guntur DH has signed an MoU for CCT to fund the unit."],
      ["December 10, 2025", "Campaign opened", "Target: ₹18,00,000 by July 2026."],
    ],
  },
  "mobile-blood-bank": {
    hero: "Rural road at dawn, a mobile van in the distance, B&W",
    heroAccent: "Green of the CCT van livery",
    story: [
      "Rural Andhra Pradesh faces a blood access problem that most city residents never see. Ambulances travel hours to reach hospitals with stored blood. Routine surgeries are postponed. Emergencies become fatal.",
      "The CCT Mobile Blood Bank project deploys a fully-equipped collection-and-storage vehicle across 18 rural sub-districts in Krishna and Guntur. It includes a cold chain, on-board screening, and capacity for emergency transfusion runs.",
      "This campaign is 80% funded. Once fully funded, routes will launch within 30 days.",
    ],
    facts: [
      ["Vehicle", "Custom Tata LPT 1109 with cold chain"],
      ["Route", "18 sub-districts, Krishna & Guntur"],
      ["Cadence", "Monthly cycle, rotating villages"],
      ["Capacity", "Up to 120 units / month"],
      ["Programme start", "Expected June 2026"],
      ["Status", "80% funded — weeks away"],
    ],
    updates: [
      ["April 14, 2026", "Chassis secured", "Tata Motors has delivered the chassis to the coach-builder."],
      ["February 28, 2026", "Route approved", "District health authority has signed off on the 18-village route."],
      ["November 2025", "Campaign launched", "Target: ₹14,00,000."],
    ],
  },
};

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const campaign = campaignBySlug(slug);
  if (!campaign) notFound();
  const story = storyBySlug[slug];
  const others = campaigns.filter((c) => c.slug !== slug);

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-24 px-6 bg-canvas">
        <div className="max-w-content mx-auto pt-8 text-[12px] text-muted tracking-[0.05em]">
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <span className="mx-2 text-border">→</span>
          <Link href="/#campaigns" className="hover:text-gold transition-colors">
            Campaigns
          </Link>
          <span className="mx-2 text-border">→</span>
          <span className="text-ink">{campaign.title}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="pt-8 pb-16 px-6 bg-canvas">
        <div className="max-w-content mx-auto">
          <div className="portrait-bg aspect-[21/9] relative border border-border">
            <span
              className="absolute w-3 h-3 rounded-full"
              style={{
                top: "42%",
                left: "34%",
                background:
                  campaign.accent === "red"
                    ? "#B8001F"
                    : campaign.accent === "amber"
                    ? "#C45A00"
                    : campaign.accent === "green"
                    ? "#107040"
                    : "#C9A961",
                boxShadow: `0 0 24px ${
                  campaign.accent === "red"
                    ? "rgba(184,0,31,0.6)"
                    : campaign.accent === "amber"
                    ? "rgba(196,90,0,0.6)"
                    : campaign.accent === "green"
                    ? "rgba(16,112,64,0.6)"
                    : "rgba(201,169,97,0.6)"
                }`,
              }}
              aria-hidden
            />
            <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
              [B&amp;W Photo: {story?.hero}]
              <br />
              <span className="text-gold/60 tracking-normal normal-case mt-1 block">
                Colour accent: {story?.heroAccent}
              </span>
            </div>
          </div>

          <Reveal>
            <div className="mt-10">
              <span className="inline-block bg-gold-soft text-gold text-[10px] tracking-eyebrow uppercase font-semibold px-2.5 py-1.5">
                {campaign.tagStyle === "featured"
                  ? "★ Featured Campaign"
                  : campaign.tagStyle === "urgent"
                  ? "⚡ Urgent Campaign"
                  : "Active Campaign"}
              </span>
              <h1 className="font-serif font-bold text-[clamp(32px,5vw,52px)] leading-[1.05] tracking-[-0.02em] mt-5">
                {campaign.title}
              </h1>
              <p className="text-muted text-[17px] mt-5 max-w-[680px] leading-[1.7]">
                {campaign.desc}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main content 2-col */}
      <section className="py-[80px] px-6 bg-canvas">
        <div className="max-w-content mx-auto grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-16 items-start">
          <div className="space-y-16">
            {/* Story */}
            <Reveal>
              <div>
                <Eyebrow tone="gold" className="mb-3">
                  The Story
                </Eyebrow>
                <h2 className="font-serif font-bold text-[clamp(24px,3vw,32px)] leading-[1.2] mb-6">
                  Why this campaign <em className="italic text-gold">matters.</em>
                </h2>
                <div className="space-y-5 text-muted text-[15px] leading-[1.85]">
                  {story?.story.map((p, i) => (
                    <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Key Facts */}
            <Reveal>
              <aside className="bg-canvas-warm border-l-[3px] border-gold p-8">
                <Eyebrow className="mb-5">Key Facts</Eyebrow>
                <div>
                  {story?.facts.map(([k, v], i) => (
                    <div
                      key={k}
                      className={`flex justify-between py-3 gap-4 ${
                        i < (story.facts.length - 1) ? "border-b border-border" : ""
                      }`}
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                        {k}
                      </span>
                      <span className="text-[14px] text-ink font-medium text-right">
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </aside>
            </Reveal>

            {/* Updates */}
            <Reveal>
              <div>
                <Eyebrow tone="gold" className="mb-3">
                  Campaign Updates
                </Eyebrow>
                <h2 className="font-serif font-bold text-[clamp(22px,2.8vw,28px)] leading-[1.2] mb-8">
                  Progress on the <em className="italic text-gold">ground.</em>
                </h2>
                <div className="relative pl-6 border-l-2 border-gold/30 space-y-8">
                  {story?.updates.map(([date, t, d], i) => (
                    <div key={i} className="relative">
                      <span className="absolute -left-[30px] top-1.5 w-3 h-3 bg-gold rounded-full border-2 border-canvas" />
                      <div className="text-[11px] tracking-eyebrow uppercase text-muted font-semibold">
                        {date}
                      </div>
                      <h4 className="font-serif font-bold text-[17px] mt-1">{t}</h4>
                      <p className="text-[14px] text-muted mt-1 leading-[1.7]">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Recent contributors */}
            <Reveal>
              <div>
                <Eyebrow tone="gold" className="mb-3">
                  Recent Contributors
                </Eyebrow>
                <h2 className="font-serif font-bold text-[clamp(22px,2.8vw,28px)] leading-[1.2] mb-6">
                  Your neighbours, on the <em className="italic text-gold">ledger.</em>
                </h2>
                <div className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1">
                  {recentContributors.map((d, i) => (
                    <div
                      key={i}
                      className="flex-shrink-0 min-w-[200px] bg-canvas-warm border border-border p-5 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-full border-[1.5px] border-gold grid place-items-center bg-gold-soft text-gold font-semibold text-[12px] flex-shrink-0">
                        {d.name === "Anonymous"
                          ? "?"
                          : d.name
                              .split(" ")
                              .map((p) => p[0])
                              .slice(0, 2)
                              .join("")}
                      </div>
                      <div>
                        <div className="font-semibold text-[13px]">{d.name}</div>
                        <div className="text-[11px] text-gold font-semibold">
                          ₹{formatIndian(d.amount)}
                        </div>
                        <div className="text-[10px] text-muted tracking-[0.06em] uppercase">
                          {d.ago}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky donate widget */}
          <div className="lg:sticky lg:top-28">
            <DonateWidget campaign={campaign} />
          </div>
        </div>
      </section>

      {/* Other campaigns */}
      <section className="py-[120px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-12">
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                Other Campaigns
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(28px,3.5vw,40px)] leading-[1.15] mt-5">
                More ways to <em className="italic text-gold">give.</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/campaign/${c.slug}`}
                className="group bg-canvas border border-border hover:border-gold transition-colors p-8 flex flex-col"
              >
                <span
                  className={`inline-block self-start text-[10px] tracking-eyebrow uppercase font-semibold px-2.5 py-1 mb-5 ${
                    c.tagStyle === "featured"
                      ? "bg-gold-soft text-gold"
                      : c.tagStyle === "urgent"
                      ? "bg-red/[0.08] text-red"
                      : "bg-ink/[0.06] text-ink"
                  }`}
                >
                  {c.tag}
                </span>
                <h3 className="font-serif font-bold text-[20px] leading-[1.3] mb-3 group-hover:text-gold transition-colors">
                  {c.title}
                </h3>
                <p className="text-[14px] text-muted leading-[1.7] mb-6 flex-grow">
                  {c.desc}
                </p>
                <div className="flex justify-between text-[13px] mb-2">
                  <span className="font-semibold">₹{formatIndian(c.raised)}</span>
                  <span className="text-muted">of ₹{formatIndian(c.goal)}</span>
                </div>
                <div className="h-1 bg-border">
                  <div
                    className="h-full"
                    style={{
                      width: `${c.pct}%`,
                      background: "linear-gradient(90deg,#C9A961,#B8001F)",
                    }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
