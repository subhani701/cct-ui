import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { articles, articleBySlug, ArticleBlock } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-24 px-6 bg-canvas">
        <div className="max-w-wide mx-auto pt-8 text-[12px] text-muted tracking-[0.05em]">
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <span className="mx-2 text-border">→</span>
          <Link href="/blog" className="hover:text-gold transition-colors">
            Think Tank
          </Link>
          <span className="mx-2 text-border">→</span>
          <span className="text-ink">{article.title}</span>
        </div>
      </div>

      {/* Hero photo */}
      <section className="pt-8 px-6 bg-canvas">
        <div className="max-w-wide mx-auto">
          <div className="portrait-bg aspect-[21/9] relative border border-border">
            <div className="absolute inset-0 grid place-items-center text-center px-6 text-[11px] tracking-[0.2em] uppercase text-white/25 font-semibold">
              [B&amp;W Photo]
              <br />
              <span className="text-white/15 normal-case tracking-normal">
                {article.heroPhoto}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Title block */}
      <section className="pt-12 pb-6 px-6 bg-canvas">
        <div className="max-w-[760px] mx-auto">
          <Reveal>
            <span className="inline-block bg-gold-soft text-gold text-[10px] tracking-eyebrow uppercase font-semibold px-2.5 py-1.5">
              {article.category}
            </span>
            <h1 className="font-serif font-bold text-[clamp(32px,5vw,48px)] leading-[1.1] tracking-[-0.01em] mt-6">
              {article.title}
            </h1>
            <div className="flex items-center gap-2 text-[11px] tracking-[0.08em] uppercase text-muted font-semibold mt-6">
              <span>{article.author}</span>
              <span className="text-border">·</span>
              <span>{article.date}</span>
              <span className="text-border">·</span>
              <span>{article.readTime}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 px-6 bg-canvas">
        <div className="max-w-[700px] mx-auto">
          {article.content.map((block, i) => (
            <BlockRenderer key={i} block={block} />
          ))}
        </div>
      </section>

      {/* Author + share */}
      <section className="pb-16 px-6 bg-canvas">
        <div className="max-w-[700px] mx-auto">
          <GoldDivider />
          <div className="mt-8 flex items-start gap-5">
            <div className="w-14 h-14 rounded-full border-[1.5px] border-gold bg-gold-soft grid place-items-center font-serif font-bold text-[20px] text-gold flex-shrink-0">
              {article.author
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div>
              <div className="font-serif font-bold text-[18px]">{article.author}</div>
              <p className="text-[14px] text-muted leading-[1.75] mt-2">
                {article.authorBio}
              </p>
            </div>
          </div>

          <GoldDivider className="mt-12" />
          <div className="mt-8">
            <Eyebrow tone="gold" className="mb-4">
              Share This Article
            </Eyebrow>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] tracking-eyebrow uppercase font-semibold">
              {[
                ["X (Twitter)", `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`https://chirotrust.org/blog/${article.slug}`)}`],
                ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://chirotrust.org/blog/${article.slug}`)}`],
                ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(article.title + " — https://chirotrust.org/blog/" + article.slug)}`],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-gold border-b border-border hover:border-gold pb-0.5 transition-colors"
                >
                  {label} →
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-[100px] px-6 bg-canvas-warm">
        <div className="max-w-content mx-auto">
          <Reveal>
            <GoldDivider />
            <Eyebrow tone="gold" className="mt-5">
              More from the Think Tank
            </Eyebrow>
            <h2 className="font-serif font-bold text-[clamp(26px,3.2vw,36px)] leading-[1.15] mt-5 mb-12">
              Keep <em className="italic text-gold">reading.</em>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <Link
                  href={`/blog/${a.slug}`}
                  className="group block bg-canvas border border-border hover:border-gold transition-colors h-full flex flex-col"
                >
                  <div className="portrait-bg aspect-[16/9] relative">
                    <div className="absolute inset-0 grid place-items-center text-center px-4">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-white/25 font-semibold leading-tight">
                        [B&amp;W]
                        <br />
                        <span className="text-white/15 normal-case tracking-normal">
                          {a.heroPhoto}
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
                    <p className="text-[13px] text-muted leading-[1.65] flex-grow">
                      {a.excerpt}
                    </p>
                    <div className="pt-5 mt-5 border-t border-border flex items-center gap-2 text-[11px] tracking-[0.08em] uppercase text-muted font-semibold">
                      <span>{a.author}</span>
                      <span className="text-border">·</span>
                      <span>{a.date}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function BlockRenderer({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-[16px] text-muted leading-[1.85] mb-6">{block.text}</p>
      );
    case "heading":
      return (
        <h2 className="font-serif font-bold text-[clamp(22px,2.8vw,28px)] leading-[1.2] mt-10 mb-5 text-ink">
          {block.text}
        </h2>
      );
    case "pullquote":
      return (
        <blockquote className="my-10 pl-8 border-l-[3px] border-gold">
          <p className="font-serif italic text-[clamp(20px,2.6vw,26px)] leading-[1.4] text-ink">
            &ldquo;{block.text}&rdquo;
          </p>
          {block.attribution && (
            <cite className="not-italic block mt-4 text-[11px] tracking-eyebrow uppercase text-muted font-semibold">
              — {block.attribution}
            </cite>
          )}
        </blockquote>
      );
    case "stat":
      return (
        <div className="my-8 py-8 border-y border-border text-center">
          <div className="font-serif font-bold text-[clamp(36px,5vw,52px)] leading-none tracking-[-0.01em]">
            {block.value}
          </div>
          <div className="mt-3 text-[11px] tracking-eyebrow uppercase text-muted font-semibold">
            {block.label}
          </div>
        </div>
      );
  }
}
