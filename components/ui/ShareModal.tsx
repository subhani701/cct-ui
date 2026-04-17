"use client";

import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  text: string;
  url: string;
};

export function ShareModal({ open, onClose, title, text, url }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const enc = (s: string) => encodeURIComponent(s);
  const targets: Array<{ label: string; href: string; icon: React.ReactNode }> = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${enc(`${title} — ${url}`)}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20 4A11 11 0 004 19L2 22l3-1a11 11 0 0015-17zm-8 17a9 9 0 01-4.5-1.2l-.3-.2-2.5.8.8-2.4-.2-.3A9 9 0 1112 21zm5-6.7c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1l-.9 1.1c-.2.2-.3.2-.5.1a7 7 0 01-3.5-3c-.3-.5.3-.5.8-1.5l-.1-.3-.8-2c-.2-.5-.4-.4-.6-.4l-.5-.1c-.2 0-.5.1-.7.3A2.8 2.8 0 005 9.5c0 1.6 1.2 3.2 1.3 3.4.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.6-.7 1.9-1.3.2-.7.2-1.2.1-1.3l-.5-.2z" />
        </svg>
      ),
    },
    {
      label: "X (Twitter)",
      href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18 2h3l-7 8 8 12h-6l-5-7-6 7H2l8-9L2 2h6l4 6z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 4h4v4H4zM4 10h4v10H4zM10 10h4v2c1-2 3-2 4-2 4 0 5 2 5 6v4h-4v-4c0-2 0-3-2-3s-3 1-3 3v4h-4z" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M14 22v-8h3l1-4h-4V7a1 1 0 011-1h3V2h-4a5 5 0 00-5 5v3H6v4h3v8z" />
        </svg>
      ),
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select in a temporary input
      const el = document.createElement("input");
      el.value = url;
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // noop
      }
      document.body.removeChild(el);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] grid place-items-center px-6 bg-black/50 animate-[fade_180ms_ease-out]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] bg-canvas border border-border origin-center animate-[pop_200ms_cubic-bezier(.16,1,.3,1)]"
      >
        <div className="flex items-start justify-between p-7 pb-4">
          <h3 className="font-serif font-bold text-[22px] leading-none">Share</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-[22px] leading-none text-muted hover:text-ink transition-colors w-8 h-8 -mr-2 -mt-1"
          >
            ×
          </button>
        </div>
        <span className="block h-[2px] w-8 bg-gold mx-7" />

        {/* Preview */}
        <div className="mx-7 mt-6 mb-4 bg-canvas-warm p-4 border border-border">
          <div className="font-serif font-bold text-[15px] leading-[1.35]">
            {title}
          </div>
          <p className="text-[12px] text-muted mt-2 leading-[1.6] line-clamp-2">
            {text}
          </p>
          <div className="text-[11px] text-gold mt-2 truncate">{url}</div>
        </div>

        {/* Targets */}
        <ul>
          {targets.map((t) => (
            <li key={t.label} className="border-t border-border">
              <a
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-7 py-4 text-[13px] font-semibold tracking-[0.04em] text-ink hover:bg-gold-soft hover:text-gold transition-colors"
              >
                <span className="w-6 grid place-items-center text-muted group-hover:text-gold">
                  {t.icon}
                </span>
                <span className="flex-1">{t.label}</span>
                <span className="text-muted">→</span>
              </a>
            </li>
          ))}
          <li className="border-t border-border">
            <button
              onClick={copyLink}
              className="w-full flex items-center gap-4 px-7 py-4 text-[13px] font-semibold tracking-[0.04em] text-ink hover:bg-gold-soft hover:text-gold transition-colors"
            >
              <span className="w-6 grid place-items-center text-muted">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <rect x="9" y="9" width="12" height="12" />
                  <path d="M15 5H5a2 2 0 00-2 2v10" />
                </svg>
              </span>
              <span className="flex-1 text-left">
                {copied ? "Copied ✓" : "Copy Link"}
              </span>
              <span className="text-muted">{copied ? "" : "→"}</span>
            </button>
          </li>
        </ul>

        <div className="p-7 pt-4 border-t border-border bg-canvas-warm">
          <div className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold mb-2">
            Or share the link directly:
          </div>
          <div className="text-[12px] font-mono text-gold bg-canvas border border-border px-3 py-2 break-all select-all">
            {url}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pop {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

/**
 * Convenience hook-style component that owns its own trigger state.
 * Use by rendering <ShareButton label="Share" title="..." text="..." url="..." />.
 */
export function ShareButton({
  label,
  title,
  text,
  url,
  variant = "gold",
  className = "",
}: {
  label: string;
  title: string;
  text: string;
  url: string;
  variant?: "gold" | "ink" | "outline" | "outlineDark";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const variants = {
    gold: "bg-gold text-ink hover:bg-[#b89750]",
    ink: "bg-ink text-canvas hover:bg-black",
    outline: "bg-transparent text-ink border border-border hover:border-gold hover:text-gold",
    outlineDark: "bg-transparent text-white/60 border border-white/15 hover:border-gold hover:text-gold",
  };
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 px-8 py-4 text-[13px] tracking-eyebrow uppercase font-semibold transition-colors ${variants[variant]} ${className}`}
      >
        {label}
      </button>
      <ShareModal
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        text={text}
        url={url}
      />
    </>
  );
}
