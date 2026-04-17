type IconProps = {
  size?: number;
  className?: string;
};

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function DropIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <path d="M12 2s-6 7-6 12a6 6 0 0012 0c0-5-6-12-6-12z" />
    </svg>
  );
}

export function EyeIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
    </svg>
  );
}

export function StarIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <path d="M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z" />
    </svg>
  );
}

export function ShieldIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <rect x="4" y="4" width="16" height="16" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function ClockIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg {...base(size)} className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export function PinIcon({ size = 14, className = "" }: IconProps) {
  return (
    <svg
      {...base(size)}
      strokeWidth={1.5}
      className={className}
      aria-hidden
    >
      <path d="M12 22s-8-7-8-13a8 8 0 0116 0c0 6-8 13-8 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function ArrowRight({ size = 14, className = "" }: IconProps) {
  return (
    <svg
      {...base(size)}
      strokeWidth={1.5}
      className={className}
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
