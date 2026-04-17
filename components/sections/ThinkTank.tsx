import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";

type Article = {
  slug: string;
  category: string;
  title: string;
  author: string;
  date: string;
  read: string;
  photo: string;
};

const articles: Article[] = [
  {
    slug: "9-5-lakh-story",
    category: "Impact Story",
    title:
      "The 9.5 Lakh Story: How CCT Built India's Largest Fan-Driven Blood Network",
    author: "CCT Editorial",
    date: "Apr 10, 2026",
    read: "8 min",
    photo: "Panoramic shot of a hundred-person blood camp, monochrome",
  },
  {
    slug: "fcra-approval",
    category: "News",
    title:
      "CCT Receives FCRA Approval — What This Means for Global Donors",
    author: "CCT",
    date: "Nov 2025",
    read: "4 min",
    photo: "Documents on a desk, shallow depth of field, B&W",
  },
  {
    slug: "diaspora-giving",
    category: "Guest Article",
    title:
      "Why India's Diaspora Is the Next Frontier for Charitable Giving",
    author: "Dr. Anand Rao",
    date: "Mar 2026",
    read: "10 min",
    photo: "Map of India with pinpoints, architectural detail, B&W",
  },
];

export function ThinkTank() {
  return (
    <section className="py-[120px] px-6 bg-canvas-warm">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="flex items-end justify-between flex-col md:flex-row gap-6 mb-[60px]">
            <div>
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                The Think Tank
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] tracking-[-0.01em] mt-5">
                From the <em className="italic text-gold">Think Tank.</em>
              </h2>
              <p className="text-muted text-[16px] mt-5 max-w-[640px] leading-[1.7]">
                Stories, insights, and updates from the frontline of impact.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-[12px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-1 hover:text-ink hover:border-ink transition-colors whitespace-nowrap"
            >
              View All Articles →
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 80}>
              <Link
                href={`/blog/${a.slug}`}
                className="group block bg-canvas border border-border hover:border-gold transition-colors h-full flex flex-col"
              >
                <div className="portrait-bg aspect-[16/9] relative">
                  <div className="absolute inset-0 grid place-items-center text-center px-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/25 font-semibold leading-tight">
                      [B&amp;W Photo]
                      <br />
                      <span className="text-white/15 normal-case tracking-normal">{a.photo}</span>
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <Eyebrow tone="gold" className="mb-3">
                    {a.category}
                  </Eyebrow>
                  <h3 className="font-serif font-bold text-[18px] leading-[1.35] mb-6 flex-grow group-hover:text-gold transition-colors">
                    {a.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] tracking-[0.08em] uppercase text-muted font-semibold pt-5 border-t border-border">
                    <span>{a.author}</span>
                    <span className="text-border">·</span>
                    <span>{a.date}</span>
                    <span className="text-border">·</span>
                    <span>{a.read}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
