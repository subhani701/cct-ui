"use client";

import { useEffect, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { cityRanks, formatIndian } from "@/lib/data";

function useCountdown() {
  const [label, setLabel] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      const diff = end.getTime() - now.getTime();
      const d = Math.floor(diff / 86_400_000);
      const h = Math.floor((diff % 86_400_000) / 3_600_000);
      const m = Math.floor((diff % 3_600_000) / 60_000);
      setLabel(`${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return label;
}

export function Leaderboard() {
  const cd = useCountdown();
  return (
    <section className="py-[120px] px-6 bg-canvas-warm">
      <div className="max-w-content mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[60px]">
            <div>
              <GoldDivider />
              <Eyebrow tone="gold" className="mt-5">
                This Month
              </Eyebrow>
              <h2 className="font-serif font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.1] mt-5">
                City <em className="italic text-gold">Leaderboard.</em>
              </h2>
            </div>
            <div className="md:text-right">
              <div className="text-[10px] tracking-[0.2em] uppercase text-muted font-semibold mb-1.5">
                Month Ends In
              </div>
              <div className="font-serif text-[22px] font-bold">{cd || "—"}</div>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="bg-canvas border border-border">
            {cityRanks.map((r) => {
              const isGold = r.rank === 1;
              return (
                <div
                  key={r.city}
                  className="grid grid-cols-[40px_1fr] md:grid-cols-[60px_180px_1fr_200px] gap-3 md:gap-6 items-center px-6 md:px-8 py-5 border-b border-border last:border-0 transition-colors hover:bg-canvas-warm"
                >
                  <div
                    className={`font-serif text-[22px] font-bold ${
                      isGold ? "text-gold" : r.rank <= 3 ? "text-ink" : "text-muted"
                    }`}
                  >
                    {String(r.rank).padStart(2, "0")}
                  </div>
                  <div className="font-semibold text-[15px]">{r.city}</div>
                  <div className="col-start-2 md:col-start-3 h-[3px] bg-border relative">
                    <div
                      className={`h-full ${isGold ? "bg-gold" : "bg-ink"}`}
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                  <div className="col-start-2 md:col-start-4 md:text-right text-[13px] text-muted">
                    <strong className="text-ink font-semibold block mb-0.5">
                      {r.units.toLocaleString("en-IN")} units
                    </strong>
                    ₹{formatIndian(r.raised)} raised
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
