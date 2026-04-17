"use client";

import { useState, useMemo } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

type Category =
  | "All"
  | "Impact Story"
  | "News"
  | "Guest Article"
  | "Podcast";

type Article = {
  slug: string;
  category: Exclude<Category, "All">;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  read: string;
  photo: string;
};

const featured: Article = {
  slug: "9-5-lakh-story",
  category: "Impact Story",
  title:
    "The 9.5 Lakh Story: How CCT Built India's Largest Fan-Driven Blood Network",
  excerpt:
    "What started as one man's response to a crisis has become a movement spanning two states, 28,000 active donors, and a model that global institutions are beginning to study.",
  author: "CCT Editorial",
  date: "April 10, 2026",
  read: "8 min read",
  photo: "Panoramic shot of a blood donation camp with hundreds of people",
};

const articles: Article[] = [
  {
    slug: "behind-the-numbers",
    category: "Impact Story",
    title: "Behind the Numbers: What 4,700 Lives Saved Really Looks Like",
    excerpt:
      "The ledger shows big numbers. This article shows six specific faces behind them.",
    author: "CCT Editorial",
    date: "Mar 2026",
    read: "6 min",
    photo: "Beneficiary portrait, eyes in sharp focus, B&W",
  },
  {
    slug: "diaspora-giving",
    category: "Guest Article",
    title: "Why India's Diaspora Is the Next Frontier for Charitable Giving",
    excerpt:
      "$110 billion in annual remittances. A fraction of that is philanthropic. The opportunity — and the obligation — is enormous.",
    author: "Dr. Anand Rao",
    date: "Mar 2026",
    read: "10 min",
    photo: "World map with a thread of light to India, B&W",
  },
  {
    slug: "fcra-approval",
    category: "News",
    title: "CCT Receives FCRA Approval — A New Chapter for Global Giving",
    excerpt:
      "After an 18-month review, the Ministry of Home Affairs has formally cleared CCT to receive foreign contributions.",
    author: "CCT",
    date: "Nov 2025",
    read: "4 min",
    photo: "Documents on a desk, wax seal, B&W",
  },
  {
    slug: "eye-donation-journey",
    category: "Impact Story",
    title: "One Pledge, Two Lives: The Eye Donation Journey",
    excerpt:
      "From the moment a pledge is signed to the moment sight is restored — the six-hour logistics chain that makes it possible.",
    author: "CCT Editorial",
    date: "Feb 2026",
    read: "5 min",
    photo: "Medical team in an operating theatre, B&W",
  },
  {
    slug: "megastar-standard",
    category: "Podcast",
    title: "The Megastar Standard — Building a Brand That Outlasts Fame",
    excerpt:
      "A conversation with two branding experts on how a cinema icon became a humanitarian institution.",
    author: "CCT Talks",
    date: "Jan 2026",
    read: "45 min",
    photo: "Microphone on a table, shallow depth of field, B&W",
  },
  {
    slug: "csr-2026",
    category: "Guest Article",
    title: "CSR in 2026: Why Corporates Choose Verified Impact Over Vanity",
    excerpt:
      "A senior CSR consultant on the shift from brochure-friendly donations to auditable impact partnerships.",
    author: "Vikram Mehta",
    date: "Dec 2025",
    read: "7 min",
    photo: "Boardroom, empty chairs, architectural light, B&W",
  },
];

const tabs: Category[] = ["All", "Impact Story", "News", "Guest Article", "Podcast"];

const tabLabel: Record<Category, string> = {
  All: "All",
  "Impact Story": "Impact Stories",
  News: "News & Events",
  "Guest Article": "Guest Articles",
  Podcast: "Podcasts",
};

export default function BlogPage() {
  const [filter, setFilter] = useState<Category>("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? articles
        : articles.filter((a) => a.category === filter),
    [filter]
  );

  return (
    <>
      <PageHero
        eyebrow="The Think Tank"
        title={
          <>
            Stories. Insights. <em className="italic text-gold">Impact.</em>
          </>
        }
        subtitle="Perspectives from the frontline of humanitarian work — for donors, volunteers, and the curious."
      />

      {/* Filter tabs */}
      <section className="px-6 bg-canvas border-b border-border">
        <div className="max-w-content mx-auto flex overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-6 py-5 text-[12px] tracking-eyebrow uppercase font-semibold whitespace-nowrap transition-colors relative ${
                filter === t ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {tabLabel[t]}
              {filter === t && (
                <span className="absolute inset-x-6 -bottom-px h-0.5 bg-gold" />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Featured */}
      {(filter === "All" || filter === featured.category) && (
        <section className="py-[80px] px-6 bg-canvas">
          <div className="max-w-wide mx-auto">
            <Reveal>
              <a
                href={`#${featured.slug}`}
                className="group block bg-canvas border border-border hover:border-gold transition-colors grid grid-cols-1 lg:grid-cols-2"
              >
                <div className="portrait-bg aspect-[4/3] lg:aspect-auto relative min-h-[320px]">
                  <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
                    [B&amp;W Photo]<br />
                    <span className="text-white/15 normal-case tracking-normal">
                      {featured.photo}
                    </span>
                  </div>
                </div>
                <div className="p-10 md:p-14 flex flex-col justify-center">
                  <span className="inline-block self-start bg-gold-soft text-gold text-[10px] tracking-eyebrow uppercase font-semibold px-2.5 py-1.5 mb-6">
                    {featured.category} · Featured
                  </span>
                  <h2 className="font-serif font-bold text-[clamp(26px,3.5vw,36px)] leading-[1.15] group-hover:text-gold transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-muted text-[15px] mt-5 leading-[1.7]">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] tracking-[0.08em] uppercase text-muted font-semibold mt-8">
                    <span>{featured.author}</span>
                    <span className="text-border">·</span>
                    <span>{featured.date}</span>
                    <span className="text-border">·</span>
                    <span>{featured.read}</span>
                  </div>
                  <span className="inline-flex items-center gap-2 mt-8 text-[12px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-0.5 self-start group-hover:text-ink group-hover:border-ink transition-colors">
                    Read Article →
                  </span>
                </div>
              </a>
            </Reveal>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="py-[80px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <div className="mb-12 flex items-end justify-between gap-4 flex-wrap">
              <div>
                <GoldDivider />
                <Eyebrow tone="gold" className="mt-5">
                  {filter === "All" ? "All Articles" : tabLabel[filter]}
                </Eyebrow>
                <h2 className="font-serif font-bold text-[clamp(28px,3.5vw,40px)] leading-[1.15] mt-5">
                  {filtered.length} {filtered.length === 1 ? "piece" : "pieces"} in this view.
                </h2>
              </div>
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted text-[15px]">
              No articles in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((a, i) => (
                <Reveal key={a.slug} delay={i * 60}>
                  <a
                    id={a.slug}
                    href="#"
                    className="group block bg-canvas border border-border hover:border-gold transition-colors h-full flex flex-col"
                  >
                    <div className="portrait-bg aspect-[16/9] relative">
                      {a.category === "Podcast" && (
                        <span
                          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-gold grid place-items-center text-ink"
                          aria-hidden
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M6 4l14 8-14 8z" />
                          </svg>
                        </span>
                      )}
                      <div className="absolute inset-0 grid place-items-center text-center px-4">
                        <span className="text-[10px] tracking-[0.2em] uppercase text-white/25 font-semibold leading-tight">
                          [B&amp;W]<br />
                          <span className="text-white/15 normal-case tracking-normal">
                            {a.photo}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="p-8 flex flex-col flex-grow">
                      <Eyebrow tone="gold" className="mb-3">
                        {a.category}
                      </Eyebrow>
                      <h3 className="font-serif font-bold text-[18px] leading-[1.35] mb-3 group-hover:text-gold transition-colors">
                        {a.title}
                      </h3>
                      <p className="text-[13px] text-muted leading-[1.65] mb-6 flex-grow">
                        {a.excerpt}
                      </p>
                      <div className="pt-5 border-t border-border flex items-center gap-2 text-[11px] tracking-[0.08em] uppercase text-muted font-semibold">
                        <span>{a.author}</span>
                        <span className="text-border">·</span>
                        <span>{a.date}</span>
                        <span className="text-border">·</span>
                        <span>{a.read}</span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterStrip />
    </>
  );
}

function NewsletterStrip() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  return (
    <section className="bg-ink text-canvas py-20 px-6">
      <div className="max-w-content mx-auto text-center">
        <GoldDivider center />
        <h3 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.2] mt-5">
          Stay <em className="italic text-gold">Informed.</em>
        </h3>
        <p className="text-white/50 text-[14px] mt-4 max-w-[480px] mx-auto leading-[1.7]">
          Quarterly impact updates. No spam. Unsubscribe anytime.
        </p>
        {subscribed ? (
          <p className="mt-8 text-gold font-serif italic text-[18px]">
            Thank you — you&apos;re in.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
            className="mt-8 flex flex-col md:flex-row max-w-[520px] mx-auto gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-4 bg-transparent border border-white/15 text-canvas text-[14px] focus:outline-none focus:border-gold placeholder:text-white/30"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gold text-ink text-[12px] tracking-eyebrow uppercase font-semibold hover:bg-[#b89750] transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="mt-5 text-[11px] tracking-[0.08em] uppercase text-white/30 font-semibold">
          Join 12,000+ subscribers who care about impact.
        </p>
      </div>
    </section>
  );
}
