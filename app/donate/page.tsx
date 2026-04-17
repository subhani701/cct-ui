"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { StepIndicator } from "@/components/ui/StepIndicator";
import { campaigns, campaignBySlug, formatIndian } from "@/lib/data";

const STEPS = ["Choose Cause", "Amount", "Your Details", "Payment"];

const presets = [
  { v: 100, l: "1 blood test" },
  { v: 250, l: "Screening kit" },
  { v: 500, l: "1 transfusion", badge: true },
  { v: 1000, l: "2 sessions" },
  { v: 2500, l: "1 month care" },
  { v: 0, l: "Any amount" },
] as const;

const causes = [
  ...campaigns.map((c) => ({
    slug: c.slug,
    title: c.title,
    desc: c.desc,
    raised: c.raised,
    goal: c.goal,
    pct: c.pct,
    tag: c.tag,
    tagStyle: c.tagStyle,
    accent: c.accent,
  })),
  {
    slug: "general-fund",
    title: "CCT General Fund",
    desc: "Let CCT allocate where it's needed most. 100% goes to operations.",
    raised: 0,
    goal: 0,
    pct: 0,
    tag: "Recommended",
    tagStyle: "featured" as const,
    accent: "gold" as const,
  },
];

const impactFor = (amt: number) => {
  if (amt >= 2500) return "Funds a full month of care for a thalassemia child.";
  if (amt >= 1000) return "Funds two complete transfusion sessions.";
  if (amt >= 500) return "Funds one complete transfusion — a full day of safety for a child.";
  if (amt >= 250) return "Covers one complete donor screening kit.";
  if (amt >= 100) return "Pays for a complete pre-donation blood test.";
  return "Every rupee is tracked to a real outcome.";
};

type Payment = "upi" | "card" | "netbanking";

export default function DonatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DonateFlow />
    </Suspense>
  );
}

function DonateFlow() {
  const params = useSearchParams();
  const initialCause = params.get("cause") ?? "";
  const initialAmount = parseInt(params.get("amount") ?? "0", 10) || 500;

  const [step, setStep] = useState(0);
  const [cause, setCause] = useState<string>(initialCause);
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState<number>(initialAmount);
  const [custom, setCustom] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pan, setPan] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [payment, setPayment] = useState<Payment>("upi");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [txnId] = useState(
    () => `CCT-TXN-2026-${Math.floor(1000 + Math.random() * 9000)}`
  );

  useEffect(() => {
    if (initialCause && step === 0) setStep(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const effective = amount === 0 ? parseInt(custom || "0", 10) || 0 : amount;
  const selectedCause = useMemo(() => {
    if (!cause) return null;
    if (cause === "general-fund")
      return causes.find((c) => c.slug === "general-fund")!;
    return campaignBySlug(cause);
  }, [cause]);

  const go = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted && selectedCause) {
    return (
      <Confirmation
        amount={effective}
        cause={selectedCause.title}
        frequency={frequency}
        txnId={txnId}
      />
    );
  }

  return (
    <>
      <section className="pt-32 pb-8 px-6 bg-canvas border-b border-border">
        <div className="max-w-wide mx-auto">
          <StepIndicator steps={STEPS} current={step} />
        </div>
      </section>

      <section className="py-[60px] px-6 bg-canvas">
        <div className="max-w-wide mx-auto grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-16 items-start">
          <div>
            {step === 0 && (
              <CauseStep cause={cause} setCause={setCause} onNext={() => go(1)} />
            )}
            {step === 1 && (
              <AmountStep
                amount={amount}
                setAmount={setAmount}
                custom={custom}
                setCustom={setCustom}
                frequency={frequency}
                setFrequency={setFrequency}
                onBack={() => go(0)}
                onNext={() => go(2)}
                effective={effective}
              />
            )}
            {step === 2 && (
              <DetailsStep
                first={first}
                setFirst={setFirst}
                last={last}
                setLast={setLast}
                email={email}
                setEmail={setEmail}
                phone={phone}
                setPhone={setPhone}
                pan={pan}
                setPan={setPan}
                city={city}
                setCity={setCity}
                message={message}
                setMessage={setMessage}
                anonymous={anonymous}
                setAnonymous={setAnonymous}
                onBack={() => go(1)}
                onNext={() => go(3)}
              />
            )}
            {step === 3 && (
              <PaymentStep
                payment={payment}
                setPayment={setPayment}
                consent={consent}
                setConsent={setConsent}
                amount={effective}
                onBack={() => go(2)}
                onSubmit={() => {
                  setSubmitted(true);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            )}
          </div>

          {/* Sticky summary */}
          <aside className="lg:sticky lg:top-28">
            <Summary
              cause={selectedCause}
              amount={effective}
              frequency={frequency}
            />
          </aside>
        </div>
      </section>
    </>
  );
}

function CauseStep({
  cause,
  setCause,
  onNext,
}: {
  cause: string;
  setCause: (s: string) => void;
  onNext: () => void;
}) {
  return (
    <div>
      <Eyebrow tone="gold" className="mb-3">
        Step 1
      </Eyebrow>
      <h1 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.1] tracking-[-0.01em]">
        Where should your donation <em className="italic text-gold">go?</em>
      </h1>
      <p className="text-muted text-[15px] mt-4 leading-[1.7]">
        Pick a specific campaign, or let CCT allocate where it&apos;s most needed.
      </p>

      <div className="mt-10 space-y-3">
        {causes.map((c) => {
          const selected = cause === c.slug;
          const accent =
            c.accent === "red"
              ? "border-t-red"
              : c.accent === "amber"
              ? "border-t-[#C45A00]"
              : c.accent === "green"
              ? "border-t-[#107040]"
              : "border-t-gold";
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCause(c.slug)}
              className={`w-full text-left p-6 border border-t-[3px] ${accent} transition-colors grid grid-cols-[1fr_auto] gap-6 items-start ${
                selected ? "border-gold bg-gold-soft" : "bg-canvas border-border hover:border-gold"
              }`}
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`text-[10px] tracking-eyebrow uppercase font-semibold px-2 py-1 ${
                      c.tagStyle === "featured"
                        ? "bg-gold-soft text-gold"
                        : c.tagStyle === "urgent"
                        ? "bg-red/[0.08] text-red"
                        : "bg-ink/[0.06] text-ink"
                    }`}
                  >
                    {c.tag}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-[18px] leading-[1.3]">
                  {c.title}
                </h3>
                <p className="text-[13px] text-muted mt-2 leading-[1.65]">
                  {c.desc}
                </p>
                {c.pct > 0 && (
                  <>
                    <div className="flex justify-between text-[12px] mt-4 mb-1.5">
                      <span className="font-semibold">
                        ₹{formatIndian(c.raised)}
                      </span>
                      <span className="text-muted">of ₹{formatIndian(c.goal)}</span>
                    </div>
                    <div className="h-1 bg-border">
                      <div
                        className="h-full"
                        style={{
                          width: `${c.pct}%`,
                          background: "linear-gradient(90deg,#C9A961,#B8001F)",
                        }}
                      />
                    </div>
                  </>
                )}
              </div>
              <span
                className={`w-5 h-5 rounded-full border-[1.5px] flex-shrink-0 mt-1 relative ${
                  selected ? "border-gold" : "border-border"
                }`}
              >
                {selected && (
                  <span className="absolute inset-1 rounded-full bg-gold" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex justify-end">
        <button
          onClick={onNext}
          disabled={!cause}
          className="px-8 py-4 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}

function AmountStep({
  amount,
  setAmount,
  custom,
  setCustom,
  frequency,
  setFrequency,
  onBack,
  onNext,
  effective,
}: {
  amount: number;
  setAmount: (n: number) => void;
  custom: string;
  setCustom: (s: string) => void;
  frequency: "once" | "monthly";
  setFrequency: (f: "once" | "monthly") => void;
  onBack: () => void;
  onNext: () => void;
  effective: number;
}) {
  return (
    <div>
      <Eyebrow tone="gold" className="mb-3">
        Step 2
      </Eyebrow>
      <h1 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.1] tracking-[-0.01em]">
        How much would you like to <em className="italic text-gold">give?</em>
      </h1>

      <div className="mt-8 inline-flex border border-border">
        {(
          [
            ["once", "One-time"],
            ["monthly", "Monthly"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFrequency(k)}
            className={`px-6 py-3 text-[12px] tracking-eyebrow uppercase font-semibold transition-colors ${
              frequency === k ? "bg-ink text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 mt-8">
        {presets.map((p) => {
          const active = (p.v === 0 && amount === 0) || p.v === amount;
          return (
            <button
              key={p.l}
              type="button"
              onClick={() => {
                setAmount(p.v);
                if (p.v !== 0) setCustom("");
              }}
              className={`relative p-5 text-left transition-all duration-200 ease-gallery border ${
                active ? "border-gold bg-gold-soft" : "border-border bg-canvas hover:border-gold"
              }`}
            >
              {"badge" in p && p.badge && (
                <span className="absolute -top-2 right-3 bg-gold text-ink text-[9px] font-semibold tracking-[0.15em] uppercase px-2 py-0.5">
                  Most Given
                </span>
              )}
              <div
                className={`font-serif font-bold text-[22px] leading-none ${
                  active ? "text-gold" : "text-ink"
                }`}
              >
                {p.v === 0 ? "Other" : `₹${p.v.toLocaleString("en-IN")}`}
              </div>
              <div className="text-[11px] text-muted mt-2 tracking-[0.05em]">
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
          placeholder="Enter any amount in ₹"
          className="w-full mt-4 px-5 py-4 border border-border text-[15px] focus:outline-none focus:border-gold"
        />
      )}

      <div className="mt-8 flex items-start gap-3 text-gold">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 21s-7-4.5-9-9a5.5 5.5 0 019-6 5.5 5.5 0 019 6c-2 4.5-9 9-9 9z" />
        </svg>
        <p className="font-serif italic text-[17px] leading-[1.5]">
          {impactFor(effective)}
        </p>
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-[12px] tracking-eyebrow uppercase font-semibold text-muted hover:text-gold transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={effective <= 0}
          className="px-8 py-4 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}

function DetailsStep({
  first,
  setFirst,
  last,
  setLast,
  email,
  setEmail,
  phone,
  setPhone,
  pan,
  setPan,
  city,
  setCity,
  message,
  setMessage,
  anonymous,
  setAnonymous,
  onBack,
  onNext,
}: {
  first: string;
  setFirst: (s: string) => void;
  last: string;
  setLast: (s: string) => void;
  email: string;
  setEmail: (s: string) => void;
  phone: string;
  setPhone: (s: string) => void;
  pan: string;
  setPan: (s: string) => void;
  city: string;
  setCity: (s: string) => void;
  message: string;
  setMessage: (s: string) => void;
  anonymous: boolean;
  setAnonymous: (b: boolean) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onNext();
      }}
    >
      <Eyebrow tone="gold" className="mb-3">
        Step 3
      </Eyebrow>
      <h1 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.1] tracking-[-0.01em]">
        Tell us about <em className="italic text-gold">yourself.</em>
      </h1>
      <p className="text-muted text-[15px] mt-4 leading-[1.7]">
        We need this for your 80G tax certificate and donation receipt.
      </p>

      <div className="mt-10 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="First Name" required value={first} onChange={setFirst} />
          <Input label="Last Name" required value={last} onChange={setLast} />
        </div>
        <Input
          label="Email"
          type="email"
          required
          value={email}
          onChange={setEmail}
          hint="Receipt and 80G certificate sent here"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Phone" type="tel" value={phone} onChange={setPhone} hint="Optional" />
          <Input
            label="PAN Number"
            value={pan}
            onChange={(v) => setPan(v.toUpperCase())}
            uppercase
            hint="For 80G tax certificate"
          />
        </div>
        <Input label="City" value={city} onChange={setCity} hint="Optional" />
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
            A message <span className="text-muted font-normal normal-case tracking-normal ml-2">(optional)</span>
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share why you're donating — it may inspire others."
            className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
          />
        </div>
      </div>

      <label className="mt-8 flex items-start gap-4 cursor-pointer">
        <button
          type="button"
          onClick={() => setAnonymous(!anonymous)}
          className={`relative w-12 h-6 border transition-colors flex-shrink-0 mt-0.5 ${
            anonymous ? "bg-gold border-gold" : "bg-canvas border-border"
          }`}
          aria-pressed={anonymous}
        >
          <span
            className={`absolute top-0.5 w-4 h-4 bg-canvas transition-all ${
              anonymous ? "left-[26px] bg-ink" : "left-0.5 bg-muted"
            }`}
          />
        </button>
        <div>
          <div className="font-semibold text-[14px]">Donate anonymously</div>
          <div className="text-[12px] text-muted mt-1">
            Your name won&apos;t appear on the public donor wall.
          </div>
        </div>
      </label>

      <div className="mt-10 bg-canvas-warm border border-border p-7">
        <Eyebrow tone="gold" className="mb-5">
          What You&apos;ll Receive
        </Eyebrow>
        <ul className="space-y-3">
          {[
            "80G Tax Certificate — auto-generated, emailed within 24 hours",
            "Digital Certificate signed by Megastar Chiranjeevi",
            "Quarterly impact updates on your chosen campaign",
            "Recognition on the CCT Donor Wall (unless anonymous)",
          ].map((p) => (
            <li key={p} className="flex items-start gap-3 text-[14px]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-gold flex-shrink-0 mt-1"
              >
                <path d="M5 12l4 4 10-10" />
              </svg>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-[12px] tracking-eyebrow uppercase font-semibold text-muted hover:text-gold transition-colors"
        >
          ← Back
        </button>
        <button
          type="submit"
          className="px-8 py-4 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors"
        >
          Continue to Payment →
        </button>
      </div>
    </form>
  );
}

function PaymentStep({
  payment,
  setPayment,
  consent,
  setConsent,
  amount,
  onBack,
  onSubmit,
}: {
  payment: Payment;
  setPayment: (p: Payment) => void;
  consent: boolean;
  setConsent: (b: boolean) => void;
  amount: number;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!consent) return;
        onSubmit();
      }}
    >
      <Eyebrow tone="gold" className="mb-3">
        Step 4
      </Eyebrow>
      <h1 className="font-serif font-bold text-[clamp(28px,3.5vw,36px)] leading-[1.1] tracking-[-0.01em]">
        Complete your <em className="italic text-gold">donation.</em>
      </h1>
      <p className="text-muted text-[15px] mt-4 leading-[1.7]">
        All payments are AES-256 encrypted. We never store your payment details.
      </p>

      <div className="mt-10 flex border border-border">
        {(
          [
            ["upi", "UPI"],
            ["card", "Card"],
            ["netbanking", "Net Banking"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setPayment(k)}
            className={`flex-1 py-4 text-[12px] tracking-eyebrow uppercase font-semibold transition-colors ${
              payment === k ? "bg-ink text-canvas" : "bg-canvas text-muted hover:text-ink"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="p-7 border border-t-0 border-border bg-canvas-warm">
        {payment === "upi" && (
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {["GPay", "PhonePe", "Paytm", "BHIM"].map((a) => (
                <button
                  key={a}
                  type="button"
                  className="px-4 py-2.5 bg-canvas border border-border text-[12px] font-semibold hover:border-gold transition-colors"
                >
                  {a}
                </button>
              ))}
            </div>
            <Input label="UPI ID" placeholder="yourname@upi" />
          </div>
        )}
        {payment === "card" && (
          <div className="space-y-4">
            <Input label="Card Number" placeholder="4111 1111 1111 1111" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Expiry" placeholder="MM / YY" />
              <Input label="CVV" placeholder="•••" />
            </div>
            <Input label="Name on Card" />
          </div>
        )}
        {payment === "netbanking" && (
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
              Select Bank
            </label>
            <select className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold">
              {["SBI", "HDFC", "ICICI", "Axis", "Kotak", "PNB", "Yes Bank", "Others"].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <label className="mt-8 flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="sr-only peer"
        />
        <span className="w-4 h-4 border border-border peer-checked:bg-gold peer-checked:border-gold transition-colors relative flex-shrink-0 mt-0.5">
          <svg
            className={`${consent ? "opacity-100" : "opacity-0"} absolute inset-0 text-ink`}
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 8l3 3 7-7" />
          </svg>
        </span>
        <span className="text-[13px] leading-[1.7] text-muted">
          I agree to CCT&apos;s Terms of Use and Refund Policy. I confirm this donation is voluntary.
        </span>
      </label>

      <button
        type="submit"
        disabled={!consent}
        className="mt-8 w-full py-5 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Donate ₹{amount.toLocaleString("en-IN")} →
      </button>
      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] tracking-[0.1em] uppercase text-muted font-semibold">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="4" y="11" width="16" height="10" />
          <path d="M8 11V7a4 4 0 018 0v4" />
        </svg>
        AES-256 encrypted · FCRA compliant · Powered by Razorpay
      </div>

      <div className="mt-10">
        <button
          type="button"
          onClick={onBack}
          className="text-[12px] tracking-eyebrow uppercase font-semibold text-muted hover:text-gold transition-colors"
        >
          ← Back
        </button>
      </div>
    </form>
  );
}

function Summary({
  cause,
  amount,
  frequency,
}: {
  cause: { title: string } | null | undefined;
  amount: number;
  frequency: "once" | "monthly";
}) {
  return (
    <div className="bg-canvas-warm border border-border p-7">
      <Eyebrow tone="gold" className="mb-4">
        Your Donation
      </Eyebrow>
      <div className="space-y-4">
        <Row label="Cause" value={cause?.title ?? "Not selected yet"} />
        <div>
          <div className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold">
            Amount
          </div>
          <div className="font-serif font-bold text-[32px] mt-1 leading-none">
            ₹{amount.toLocaleString("en-IN")}
          </div>
          <div className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold mt-1.5">
            {frequency === "monthly" ? "Monthly" : "One-time"}
          </div>
        </div>
        <div>
          <div className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold">
            Impact
          </div>
          <p className="font-serif italic text-[14px] text-gold mt-1.5 leading-[1.5]">
            {impactFor(amount)}
          </p>
        </div>
      </div>
      <GoldDivider className="my-6" />
      <ul className="space-y-2.5 text-[12px] text-muted">
        {[
          "100% to the cause",
          "80G tax deductible",
          "SSL encrypted",
          "FCRA compliant",
          "Instant receipt",
        ].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold flex-shrink-0">
              <path d="M5 12l4 4 10-10" />
            </svg>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] tracking-[0.08em] uppercase text-muted font-semibold">
        {label}
      </div>
      <div className="text-[14px] font-medium mt-1">{value}</div>
    </div>
  );
}

function Confirmation({
  amount,
  cause,
  frequency,
  txnId,
}: {
  amount: number;
  cause: string;
  frequency: "once" | "monthly";
  txnId: string;
}) {
  return (
    <section className="pt-40 pb-[140px] px-6 bg-canvas min-h-screen">
      <div className="max-w-[640px] mx-auto text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <h1 className="font-serif font-bold text-[clamp(36px,5vw,52px)] leading-[1.05] mt-8">
          Thank <em className="italic text-gold">You.</em>
        </h1>
        <p className="text-muted text-[17px] mt-6 leading-[1.7]">
          Your contribution of{" "}
          <strong className="text-ink">₹{formatIndian(amount)}</strong> to{" "}
          <strong className="text-ink">{cause}</strong> has been received.
        </p>

        <div className="mt-10 text-left bg-canvas border border-border border-t-[3px] border-t-gold p-8">
          <Eyebrow tone="gold" className="mb-5">
            Receipt Summary
          </Eyebrow>
          <div className="space-y-3 text-[14px]">
            {[
              ["Transaction ID", txnId],
              ["Cause", cause],
              ["Amount", `₹${formatIndian(amount)}`],
              ["Frequency", frequency === "monthly" ? "Monthly" : "One-time"],
              ["80G Certificate", "Will be emailed within 24 hours"],
              ["Donor Certificate", "Signed by Megastar Chiranjeevi — within 7 days"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between py-3 gap-4 border-b border-border last:border-0"
              >
                <span className="text-muted text-[11px] tracking-[0.08em] uppercase font-semibold">
                  {k}
                </span>
                <span className="text-ink font-medium text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Link
            href="/donate"
            className="inline-flex items-center gap-2.5 px-8 py-[15px] text-[13px] font-medium tracking-[0.05em] bg-transparent text-ink border border-border hover:border-gold hover:text-gold transition-all"
          >
            Make Another Donation
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 px-8 py-[15px] text-[13px] font-medium tracking-[0.05em] bg-ink text-canvas border border-transparent hover:bg-black transition-all"
          >
            Return Home
          </Link>
        </div>

        <GoldDivider center className="mt-16 mb-8" />
        <div className="bg-canvas-warm border border-border p-6 text-left">
          <p className="text-[14px] text-ink mb-3">
            You&apos;ve given financially. Have you considered donating blood too?
          </p>
          <Link
            href="/give-blood"
            className="text-[12px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-0.5 hover:text-ink hover:border-ink transition-colors"
          >
            Register as a Blood Donor →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Input({
  label,
  type = "text",
  required,
  value,
  onChange,
  hint,
  placeholder,
  uppercase,
}: {
  label: string;
  type?: string;
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
  hint?: string;
  placeholder?: string;
  uppercase?: boolean;
}) {
  return (
    <div>
      <label className="flex items-baseline justify-between mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-ink">
          {label} {required && <span className="text-red">*</span>}
        </span>
        {hint && <span className="text-[10px] text-muted">{hint}</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value ?? undefined}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        placeholder={placeholder}
        className={`w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold ${
          uppercase ? "uppercase" : ""
        }`}
      />
    </div>
  );
}
