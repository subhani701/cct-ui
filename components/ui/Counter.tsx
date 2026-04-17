"use client";

import { useEffect, useRef, useState } from "react";
import { formatIndian } from "@/lib/data";

type Props = {
  target: number;
  suffix?: string;
  indian?: boolean;
  duration?: number;
  className?: string;
};

export function Counter({
  target,
  suffix = "",
  indian = false,
  duration = 1600,
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started.current) return;
          started.current = true;
          const start = performance.now();
          const step = (t: number) => {
            const p = Math.min((t - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(target * eased);
            if (p < 1) requestAnimationFrame(step);
            else setValue(target);
          };
          requestAnimationFrame(step);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [target, duration]);

  const display = indian
    ? formatIndian(value)
    : Math.round(value).toLocaleString("en-IN");

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
