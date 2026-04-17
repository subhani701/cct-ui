type Props = {
  steps: string[];
  current: number; // 0-indexed
};

export function StepIndicator({ steps, current }: Props) {
  return (
    <ol className="flex items-center gap-2 md:gap-4 flex-wrap">
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s} className="flex items-center gap-3">
            <span
              className={`w-8 h-8 rounded-full grid place-items-center text-[12px] font-semibold transition-colors ${
                done
                  ? "bg-[#107040] text-canvas"
                  : active
                  ? "bg-gold text-ink border-[1.5px] border-gold"
                  : "bg-canvas border border-border text-muted"
              }`}
            >
              {done ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12l4 4 10-10" />
                </svg>
              ) : (
                String(i + 1).padStart(2, "0")
              )}
            </span>
            <span
              className={`text-[11px] tracking-eyebrow uppercase font-semibold ${
                active ? "text-ink" : done ? "text-muted" : "text-muted-2"
              }`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <span
                className={`hidden md:block w-10 h-px ${
                  done ? "bg-gold" : "bg-border"
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
