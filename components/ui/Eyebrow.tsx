type Props = {
  children: React.ReactNode;
  tone?: "ink" | "gold" | "muted" | "white";
  className?: string;
};

export function Eyebrow({ children, tone = "ink", className = "" }: Props) {
  const toneClass =
    tone === "gold"
      ? "text-gold"
      : tone === "muted"
      ? "text-muted"
      : tone === "white"
      ? "text-white/60"
      : "text-ink";
  return (
    <span
      className={`block text-[11px] font-semibold uppercase tracking-eyebrow ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
