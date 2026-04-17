"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const centerLinks = [
  { href: "/", label: "Home" },
  { href: "/impact", label: "Impact Ledger" },
  { href: "/community", label: "Community" },
  { href: "/blog", label: "Blog" },
  { href: "/transparency", label: "Transparency" },
  { href: "/contact", label: "Contact" },
];

type ContributeItem = { href: string; label: string };
type ContributeGroup = { label: string; items: ContributeItem[] };

const contributeGroups: ContributeGroup[] = [
  {
    label: "Financial",
    items: [
      { href: "/donate", label: "Support a Campaign" },
      { href: "/donate?cause=general-fund", label: "General Contribution" },
    ],
  },
  {
    label: "Blood & Eye",
    items: [
      { href: "/give-blood", label: "Register as Blood Donor" },
      { href: "/pledge-eyes", label: "Pledge Your Eyes" },
    ],
  },
  {
    label: "In-Kind",
    items: [{ href: "/donate-items", label: "Contribute Supplies & Materials" }],
  },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<"en" | "te">("en");
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-[100] h-16 flex items-center px-6 md:px-8 border-b transition-all duration-300 ease-gallery ${
          scrolled || mobileOpen
            ? "bg-white/95 backdrop-blur-md border-border"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="flex items-center justify-between w-full max-w-wide mx-auto">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Chiranjeevi Charitable Trust — Home"
          >
            <Image
              src="/logo.jpg"
              alt="CCT"
              width={80}
              height={80}
              priority
              className="w-10 h-10 rounded-full object-cover ring-1 ring-border"
            />
            <span className="font-semibold tracking-brand text-[13px]">CCT</span>
          </Link>

          <ul className="hidden lg:flex gap-6 xl:gap-8">
            {centerLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative text-[11px] font-semibold uppercase tracking-eyebrow py-1 transition-colors text-ink hover:text-gold ${
                      active
                        ? "after:content-[''] after:absolute after:-bottom-1.5 after:inset-x-0 after:h-0.5 after:bg-gold"
                        : ""
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-brand">
              <button
                onClick={() => setLang("en")}
                className={`px-1.5 py-1 transition-colors ${
                  lang === "en" ? "text-ink" : "text-muted-2 hover:text-gold"
                }`}
              >
                EN
              </button>
              <span className="text-border">|</span>
              <button
                onClick={() => setLang("te")}
                className={`px-1.5 py-1 transition-colors ${
                  lang === "te" ? "text-ink" : "text-muted-2 hover:text-gold"
                }`}
              >
                తెలు
              </button>
            </div>

            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-haspopup="true"
                className={`inline-flex items-center gap-2 px-6 py-2.5 text-[12px] font-semibold tracking-[0.08em] uppercase bg-ink text-canvas border-b-2 transition-colors ${
                  open ? "border-gold" : "border-ink hover:border-gold"
                }`}
              >
                Contribute
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`transition-transform ${open ? "rotate-180" : ""}`}
                  aria-hidden
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {open && (
                <div className="absolute top-full right-0 mt-2 w-[320px] bg-canvas border-t-[3px] border-t-gold border border-border shadow-[0_12px_48px_rgba(0,0,0,0.08)]">
                  <div className="px-6 pt-5 pb-1">
                    <span className="block text-[10px] tracking-[0.2em] uppercase text-gold font-semibold">
                      How to Contribute
                    </span>
                  </div>
                  {contributeGroups.map((g) => (
                    <div key={g.label} className="pt-4">
                      <div className="flex items-center gap-3 px-6 mb-2">
                        <span className="text-[10px] tracking-[0.14em] uppercase text-gold font-semibold whitespace-nowrap">
                          {g.label}
                        </span>
                        <span className="flex-1 h-px bg-gold/30" />
                      </div>
                      <ul>
                        {g.items.map((it) => (
                          <li key={it.href}>
                            <Link
                              href={it.href}
                              onClick={() => setOpen(false)}
                              className="flex items-center justify-between gap-3 px-6 py-3 text-[14px] font-medium text-ink hover:bg-canvas-warm transition-colors"
                            >
                              <span>{it.label}</span>
                              <span className="text-muted">→</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link
                    href="/emergency"
                    onClick={() => setOpen(false)}
                    className="mt-2 flex items-center justify-between gap-3 px-6 py-3.5 text-[12px] tracking-[0.04em] font-semibold text-red bg-canvas-warm border-t border-border hover:bg-[#FDF0F2] transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red" />
                      Emergency Blood Request
                    </span>
                    <span>→</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          >
            <span
              className={`block h-[1.5px] w-6 bg-ink transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-ink transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-ink transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-[99] bg-canvas overflow-y-auto">
          <div className="px-6 py-10 max-w-md mx-auto space-y-10">
            <MobileGroup label="Explore">
              <MobileLink href="/" label="Home" />
              <MobileLink href="/impact" label="Impact Ledger" />
              <MobileLink href="/community" label="Community" />
              <MobileLink href="/blog" label="Blog" />
              <MobileLink href="/transparency" label="Transparency" />
              <MobileLink href="/contact" label="Contact" />
            </MobileGroup>

            <MobileGroup label="Contribute">
              <MobileLink href="/donate" label="Support a Campaign" />
              <MobileLink href="/donate?cause=general-fund" label="General Contribution" />
              <MobileLink href="/give-blood" label="Register as Blood Donor" />
              <MobileLink href="/pledge-eyes" label="Pledge Your Eyes" />
              <MobileLink href="/donate-items" label="Contribute Supplies & Materials" />
            </MobileGroup>

            <MobileGroup label="Urgent">
              <MobileLink href="/emergency" label="Emergency Blood Request" tone="red" />
            </MobileGroup>

            <div className="pt-6 border-t border-border">
              <div className="text-[10px] tracking-eyebrow uppercase text-gold font-semibold mb-3">
                Language
              </div>
              <div className="flex items-center gap-3 text-[13px] font-semibold tracking-brand">
                <button
                  onClick={() => setLang("en")}
                  className={`px-3 py-2 border ${
                    lang === "en" ? "border-gold text-ink" : "border-border text-muted-2"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLang("te")}
                  className={`px-3 py-2 border ${
                    lang === "te" ? "border-gold text-ink" : "border-border text-muted-2"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MobileGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[10px] tracking-eyebrow uppercase text-gold font-semibold mb-4">
        {label}
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function MobileLink({
  href,
  label,
  tone = "ink",
}: {
  href: string;
  label: string;
  tone?: "ink" | "red";
}) {
  return (
    <Link
      href={href}
      className={`block py-3 border-b border-border text-[15px] font-serif ${
        tone === "red" ? "text-red" : "text-ink"
      } hover:text-gold transition-colors`}
    >
      {label}
    </Link>
  );
}
