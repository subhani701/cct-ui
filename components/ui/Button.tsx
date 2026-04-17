import Link from "next/link";

type Variant = "primary" | "outline" | "outlineDark" | "red" | "gold";

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
};

export function Button({ href, variant = "primary", children, className = "" }: Props) {
  const base =
    "inline-flex items-center gap-2.5 px-8 py-[15px] text-[13px] font-medium tracking-[0.05em] leading-none border transition-all duration-[250ms] ease-gallery whitespace-nowrap";
  const variants: Record<Variant, string> = {
    primary: "bg-ink text-canvas border-transparent hover:-translate-y-px hover:bg-black",
    outline: "bg-transparent text-ink border-border hover:border-gold hover:text-gold",
    outlineDark:
      "bg-transparent text-white/60 border-white/15 hover:border-gold hover:text-gold",
    red: "bg-red text-canvas border-transparent hover:bg-[#900018] hover:-translate-y-px",
    gold: "bg-gold text-ink border-transparent hover:bg-[#b89750]",
  };
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
