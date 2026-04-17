type Props = {
  size?: "sm" | "md";
  center?: boolean;
  className?: string;
};

export function GoldDivider({ size = "md", center = false, className = "" }: Props) {
  const width = size === "sm" ? "w-8" : "w-12";
  const align = center ? "mx-auto" : "";
  return <span className={`block h-[2px] bg-gold ${width} ${align} ${className}`} />;
}
