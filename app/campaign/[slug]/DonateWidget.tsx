"use client";

import Link from "next/link";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Campaign, formatIndian } from "@/lib/data";

const presets = [
  { v: 500, l: "1 session" },
  { v: 1000, l: "2 sessions" },
  { v: 2500, l: "5 sessions" },
  { v: 5000, l: "10 sessions" },
  { v: 10000, l: "20 sessions" },
  { v: 0, l: "Other" },
];

const impactFor = (amt: number) => {
  if (amt >= 10000) return `Your ₹${amt.toLocaleString("en-IN")} funds 20 complete transfusion sessions.`;
  if (amt >= 5000) return `Your ₹${amt.toLocaleString("en-IN")} funds 10 complete transfusion sessions.`;
  if (amt >= 2500) return `Your ₹${amt.toLocaleString("en-IN")} funds 5 complete transfusion sessions.`;
  if (amt >= 1000) return `Your ₹${amt.toLocaleString("en-IN")} funds 2 complete transfusion sessions.`;
  if (amt >= 500) return "Your ₹500 funds 1 complete transfusion session for a child.";
  return "Every rupee is tracked to a real outcome.";
};

export function DonateWidget({ campaign }: { campaign: Campaign }) {
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState("");
  const effective = amount === 0 ? parseInt(custom || "0", 10) || 0 : amount;

  return (
    <div className="bg-canvas border border-border border-t-[3px] border-t-gold p-8">
      <div className="font-serif font-bold text-[24px] leading-none">
        ₹{formatIndian(campaign.raised)}
      </div>
      <div className="text-[13px] text-muted mt-2">
        of ₹{formatIndian(campaign.goal)}
      </div>
      <div className="h-1 bg-border mt-4">
        <div
          className="h-full"
          style={{
            width: `${campaign.pct}%`,
            background: "linear-gradient(90deg,#C9A961,#B8001F)",
          }}
        />
      </div>
      <div className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold mt-3 flex justify-between">
        <span>{campaign.donors.toLocaleString("en-IN")} donors</span>
        {campaign.daysLeft && <span>{campaign.daysLeft} days left</span>}
      </div>

      <GoldDivider className="my-6" />

      <Eyebrow className="mb-4">Donate</Eyebrow>
      <div className="grid grid-cols-3 gap-2">
        {presets.map((p) => {
          const active = (p.v === 0 && amount === 0) || p.v === amount;
          return (
            <button
              key={p.l}
              onClick={() => {
                setAmount(p.v);
                if (p.v !== 0) setCustom("");
              }}
              className={`p-3 text-left transition-all duration-200 ease-gallery border ${
                active
                  ? "border-gold bg-gold-soft"
                  : "border-border bg-canvas hover:border-gold"
              }`}
            >
              <div
                className={`font-serif font-bold text-[16px] leading-none ${
                  active ? "text-gold" : "text-ink"
                }`}
              >
                {p.v === 0 ? "Other" : `₹${p.v.toLocaleString("en-IN")}`}
              </div>
              <div className="text-[10px] text-muted mt-1 tracking-[0.04em]">
                {p.l}
              </div>
            </button>
          );
        })}
      </div>
      {amount === 0 && (
        <input
          type="number"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          placeholder="Enter amount in ₹"
          className="w-full mt-3 px-3 py-3 border border-border text-[14px] focus:outline-none focus:border-gold"
        />
      )}

      <p className="font-serif italic text-[14px] text-gold mt-4 leading-[1.5]">
        {impactFor(effective)}
      </p>

      <Link
        href={`/donate?cause=${campaign.slug}&amount=${effective}`}
        className="block w-full mt-5 py-4 bg-red text-canvas text-center text-[12px] tracking-eyebrow uppercase font-semibold hover:bg-[#900018] transition-colors"
      >
        Donate to This Campaign →
      </Link>

      <div className="text-center text-[10px] tracking-[0.08em] uppercase text-muted font-semibold mt-3">
        100% to the cause · 80G eligible · AES-256
      </div>

      <GoldDivider className="my-6" />

      <Eyebrow className="mb-3">What you&apos;ll receive</Eyebrow>
      <ul className="space-y-2.5 text-[12.5px] text-muted leading-[1.6]">
        {[
          "80G Tax Receipt (auto-generated)",
          "Donor Certificate",
          "Quarterly campaign updates",
        ].map((t) => (
          <li key={t} className="flex items-start gap-2">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold mt-1 flex-shrink-0">
              <path d="M5 12l4 4 10-10" />
            </svg>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
