"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ShareButton } from "@/components/ui/ShareModal";
import { StepIndicator } from "@/components/ui/StepIndicator";

const STEPS = ["Health Profile", "Eligibility", "Schedule", "Confirmation"];

const bloodGroups = [
  "A+",
  "A−",
  "B+",
  "B−",
  "O+",
  "O−",
  "AB+",
  "AB−",
  "I don't know",
];

const cities = [
  "Hyderabad",
  "Vijayawada",
  "Guntur",
  "Tirupati",
  "Visakhapatnam",
  "Warangal",
  "Nellore",
  "Kakinada",
  "Other",
];

const screening = [
  "I have donated blood in the last 3 months",
  "I am currently taking medication",
  "I have had a tattoo or piercing in the last 6 months",
  "I have been diagnosed with HIV, Hepatitis B, or Hepatitis C",
  "I am currently pregnant or breastfeeding",
  "I have had major surgery in the last 12 months",
];

const events = [
  {
    date: "Apr 20",
    title: "Megastar Birthday Drive",
    loc: "HITEC City, Hyderabad",
    slots: 142,
  },
  {
    date: "Apr 22",
    title: "Vijayawada Grand Camp",
    loc: "Vijayawada",
    slots: 210,
  },
  {
    date: "May 4",
    title: "Walk for Sight + Blood Camp",
    loc: "Jubilee Hills, Hyderabad",
    slots: 80,
  },
];

const centres = [
  {
    name: "CCT Central Blood Bank",
    addr: "Road No. 12, Banjara Hills, Hyderabad",
    hours: "Open 8 AM – 6 PM, Mon–Sat",
  },
  {
    name: "CCT Vijayawada Centre",
    addr: "MG Road, Labbipet, Vijayawada",
    hours: "Open 8 AM – 6 PM, Mon–Sat",
  },
  {
    name: "CCT Tirupati Partner Hospital",
    addr: "Renigunta Road, Tirupati",
    hours: "Open 8 AM – 6 PM, Mon–Sat",
  },
];

type Profile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  bloodGroup: string;
  gender: string;
  weight: string;
  city: string;
  flags: boolean[];
};

export default function GiveBloodPage() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<Profile>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    bloodGroup: "",
    gender: "",
    weight: "",
    city: "",
    flags: screening.map(() => false),
  });
  const [mode, setMode] = useState<"drive" | "walkin" | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
  const [selectedCentre, setSelectedCentre] = useState<number | null>(null);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [referenceId] = useState(() =>
    `CCT-BD-2026-${Math.floor(1000 + Math.random() * 9000)}`
  );

  const hasFlag = profile.flags.some(Boolean);
  const weightOk = parseFloat(profile.weight || "0") >= 45;
  const eligible = !hasFlag && weightOk;

  const selectedLocation = useMemo(() => {
    if (mode === "drive" && selectedEvent !== null) return events[selectedEvent];
    if (mode === "walkin" && selectedCentre !== null)
      return { date: "Walk-in", title: centres[selectedCentre].name, loc: centres[selectedCentre].addr, slots: 0 };
    return null;
  }, [mode, selectedEvent, selectedCentre]);

  const go = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="pt-32 pb-8 px-6 bg-canvas border-b border-border">
        <div className="max-w-[820px] mx-auto">
          <StepIndicator steps={STEPS} current={step} />
        </div>
      </section>

      <section className="py-[80px] px-6 bg-canvas">
        <div className="max-w-[640px] mx-auto">
          {step === 0 && (
            <HealthStep
              profile={profile}
              setProfile={setProfile}
              onSubmit={() => go(1)}
            />
          )}
          {step === 1 && (
            <EligibilityStep
              eligible={eligible}
              hasFlag={hasFlag}
              weightOk={weightOk}
              profile={profile}
              onNext={() => go(2)}
              onBack={() => go(0)}
            />
          )}
          {step === 2 && (
            <ScheduleStep
              profile={profile}
              mode={mode}
              setMode={setMode}
              selectedEvent={selectedEvent}
              setSelectedEvent={setSelectedEvent}
              selectedCentre={selectedCentre}
              setSelectedCentre={setSelectedCentre}
              preferredDate={preferredDate}
              setPreferredDate={setPreferredDate}
              preferredSlot={preferredSlot}
              setPreferredSlot={setPreferredSlot}
              notes={notes}
              setNotes={setNotes}
              onConfirm={() => go(3)}
              onBack={() => go(1)}
            />
          )}
          {step === 3 && selectedLocation && (
            <ConfirmationStep
              profile={profile}
              referenceId={referenceId}
              location={selectedLocation}
              date={preferredDate}
              slot={preferredSlot}
            />
          )}
        </div>
      </section>
    </>
  );
}

function HealthStep({
  profile,
  setProfile,
  onSubmit,
}: {
  profile: Profile;
  setProfile: (p: Profile) => void;
  onSubmit: () => void;
}) {
  const hasFlag = profile.flags.some(Boolean);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <GoldDivider />
      <Eyebrow tone="gold" className="mt-5">
        Blood Donation · Registration
      </Eyebrow>
      <h1 className="font-serif font-bold text-[clamp(36px,5vw,52px)] leading-[1.1] tracking-[-0.01em] mt-6">
        Give the Gift of <em className="italic text-gold">Life.</em>
      </h1>
      <p className="text-muted text-[15px] mt-5 leading-[1.7]">
        Register your health profile and we&apos;ll match you with those who need you most. Takes 5 minutes. No account needed.
      </p>

      <div className="mt-12 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField label="First Name" required value={profile.firstName} onChange={(v) => setProfile({ ...profile, firstName: v })} />
          <TextField label="Last Name" required value={profile.lastName} onChange={(v) => setProfile({ ...profile, lastName: v })} />
        </div>
        <TextField label="Email" type="email" required value={profile.email} onChange={(v) => setProfile({ ...profile, email: v })} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField label="Phone" type="tel" required prefix="+91" value={profile.phone} onChange={(v) => setProfile({ ...profile, phone: v })} />
          <TextField label="Date of Birth" type="date" required value={profile.dob} onChange={(v) => setProfile({ ...profile, dob: v })} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField label="Blood Group" required options={bloodGroups} value={profile.bloodGroup} onChange={(v) => setProfile({ ...profile, bloodGroup: v })} />
          <SelectField label="Gender" options={["Male", "Female", "Other", "Prefer not to say"]} value={profile.gender} onChange={(v) => setProfile({ ...profile, gender: v })} />
        </div>
        <div>
          <TextField label="Weight (kg)" type="number" required value={profile.weight} onChange={(v) => setProfile({ ...profile, weight: v })} />
          <p className="text-[12px] text-muted mt-2">Minimum 45 kg required for blood donation.</p>
        </div>
        <SelectField label="City" required options={cities} value={profile.city} onChange={(v) => setProfile({ ...profile, city: v })} />
      </div>

      <div className="my-10 h-px bg-gold/30" />

      <Eyebrow>Medical Screening</Eyebrow>
      <p className="text-[14px] text-muted mt-3 mb-6">
        Please answer honestly. This protects both you and the recipient.
      </p>

      <ul className="space-y-3">
        {screening.map((q, i) => (
          <li key={q}>
            <label className="flex items-start gap-3 p-4 border border-border cursor-pointer hover:border-gold has-[:checked]:border-gold has-[:checked]:bg-gold-soft transition-colors">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={profile.flags[i]}
                onChange={(e) => {
                  const flags = [...profile.flags];
                  flags[i] = e.target.checked;
                  setProfile({ ...profile, flags });
                }}
              />
              <span className="w-4 h-4 border border-border peer-checked:bg-gold peer-checked:border-gold transition-colors relative flex-shrink-0 mt-1">
                <svg
                  className="opacity-0 peer-checked:opacity-100 absolute inset-0 text-ink"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 8l3 3 7-7" />
                </svg>
              </span>
              <span className="text-[14px] text-ink">{q}</span>
            </label>
          </li>
        ))}
      </ul>

      {hasFlag && (
        <div className="mt-6 bg-gold-soft border-l-[3px] border-gold p-5 text-[13.5px] leading-[1.7]">
          Based on your answers, a CCT coordinator will review your eligibility. You&apos;ll receive a call within 24 hours.
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="text-[12px] tracking-eyebrow uppercase font-semibold text-muted hover:text-gold transition-colors"
        >
          ← Back to Home
        </Link>
        <button
          type="submit"
          className="px-8 py-4 bg-ink text-canvas text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-black transition-colors"
        >
          Check My Eligibility →
        </button>
      </div>
    </form>
  );
}

function EligibilityStep({
  eligible,
  hasFlag,
  weightOk,
  profile,
  onNext,
  onBack,
}: {
  eligible: boolean;
  hasFlag: boolean;
  weightOk: boolean;
  profile: Profile;
  onNext: () => void;
  onBack: () => void;
}) {
  if (eligible) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#107040]/15 border-[1.5px] border-[#107040] grid place-items-center text-[#107040]">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <h1 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-8">
          You&apos;re Eligible to <em className="italic text-gold">Donate.</em>
        </h1>

        <div className="mt-10 text-left bg-canvas-warm border-l-[3px] border-[#107040] p-6 space-y-3">
          {[
            ["Blood Group", profile.bloodGroup || "—", true],
            ["Weight", `${profile.weight} kg`, true],
            ["Medical", "No disqualifying conditions", true],
            ["Last Donation", "Not within 3 months", true],
          ].map(([k, v]) => (
            <div
              key={k as string}
              className="flex justify-between items-center text-[14px] py-2 border-b border-border last:border-0"
            >
              <span className="text-muted">{k}</span>
              <span className="flex items-center gap-2 font-semibold">
                <span>{v}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#107040" strokeWidth="2">
                  <path d="M5 12l4 4 10-10" />
                </svg>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-gold-soft border-l-[3px] border-gold p-6 text-left">
          <p className="font-serif italic text-[18px] text-ink leading-[1.5]">
            A single blood donation can save up to 3 lives.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="text-[12px] tracking-eyebrow uppercase font-semibold text-muted hover:text-gold transition-colors"
          >
            ← Back
          </button>
          <button
            onClick={onNext}
            className="px-8 py-4 bg-gold text-ink text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-[#b89750] transition-colors"
          >
            Schedule My Donation →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center">
      <div className="w-16 h-16 mx-auto rounded-full bg-[#C45A00]/15 border-[1.5px] border-[#C45A00] grid place-items-center text-[#C45A00]">
        <span className="text-[28px] font-bold font-serif leading-none">!</span>
      </div>
      <h1 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-8">
        We Need to <em className="italic text-gold">Review</em> Your Profile.
      </h1>
      <p className="text-muted text-[15px] mt-5 max-w-[500px] mx-auto leading-[1.8]">
        Based on your {hasFlag ? "medical history" : "weight"}, a CCT coordinator will contact you at{" "}
        <strong className="text-ink">{profile.phone || "your phone number"}</strong>{" "}
        within 24 hours to discuss eligibility.
      </p>
      <div className="mt-10 bg-canvas-warm border border-border p-6 text-left text-[14px] text-muted leading-[1.7]">
        This doesn&apos;t mean you can&apos;t donate — many conditions have temporary
        deferral periods. Our team will guide you through the next steps, and can often
        reschedule you for a later date.
        {!weightOk && (
          <div className="mt-3 text-ink">
            Current weight minimum is <strong>45 kg</strong>; yours: {profile.weight || "—"} kg.
          </div>
        )}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="text-[12px] tracking-eyebrow uppercase font-semibold text-muted hover:text-gold transition-colors"
        >
          ← Back
        </button>
        <Link
          href="/"
          className="px-8 py-4 bg-transparent text-ink border border-border hover:border-gold hover:text-gold text-[13px] tracking-eyebrow uppercase font-semibold transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ScheduleStep({
  profile,
  mode,
  setMode,
  selectedEvent,
  setSelectedEvent,
  selectedCentre,
  setSelectedCentre,
  preferredDate,
  setPreferredDate,
  preferredSlot,
  setPreferredSlot,
  notes,
  setNotes,
  onConfirm,
  onBack,
}: {
  profile: Profile;
  mode: "drive" | "walkin" | null;
  setMode: (m: "drive" | "walkin") => void;
  selectedEvent: number | null;
  setSelectedEvent: (n: number) => void;
  selectedCentre: number | null;
  setSelectedCentre: (n: number) => void;
  preferredDate: string;
  setPreferredDate: (s: string) => void;
  preferredSlot: string;
  setPreferredSlot: (s: string) => void;
  notes: string;
  setNotes: (s: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}) {
  const canConfirm =
    ((mode === "drive" && selectedEvent !== null) ||
      (mode === "walkin" && selectedCentre !== null)) &&
    preferredDate &&
    preferredSlot;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canConfirm) onConfirm();
      }}
    >
      <GoldDivider />
      <h1 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-5">
        Choose Where and <em className="italic text-gold">When.</em>
      </h1>
      <p className="text-muted text-[15px] mt-5">
        Two ways to donate. Pick the one that suits you.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <ModeCard
          active={mode === "drive"}
          title="Join an Upcoming Blood Drive"
          desc="Donate at a scheduled CCT camp in your city."
          onClick={() => setMode("drive")}
        />
        <ModeCard
          active={mode === "walkin"}
          title="Walk In at a CCT Centre"
          desc="Visit a CCT partner hospital at your convenience."
          onClick={() => setMode("walkin")}
        />
      </div>

      {mode === "drive" && (
        <div className="mt-8 space-y-3">
          <Eyebrow className="mb-2">Drives near {profile.city || "you"}</Eyebrow>
          {events.map((e, i) => (
            <button
              key={e.title}
              type="button"
              onClick={() => setSelectedEvent(i)}
              className={`w-full text-left p-5 border transition-colors grid grid-cols-[80px_1fr_auto] gap-5 items-center ${
                selectedEvent === i
                  ? "border-gold bg-gold-soft"
                  : "border-border bg-canvas hover:border-gold"
              }`}
            >
              <div className="font-serif font-bold text-[20px]">{e.date}</div>
              <div>
                <div className="font-semibold text-[15px]">{e.title}</div>
                <div className="text-[12px] text-muted mt-1">{e.loc}</div>
              </div>
              <div
                className={`text-[12px] font-semibold ${
                  e.slots < 100 ? "text-red" : "text-muted"
                }`}
              >
                {e.slots} slots
              </div>
            </button>
          ))}
        </div>
      )}

      {mode === "walkin" && (
        <div className="mt-8 space-y-3">
          <Eyebrow className="mb-2">CCT Centres</Eyebrow>
          {centres.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setSelectedCentre(i)}
              className={`w-full text-left p-5 border transition-colors ${
                selectedCentre === i
                  ? "border-gold bg-gold-soft"
                  : "border-border bg-canvas hover:border-gold"
              }`}
            >
              <div className="font-semibold text-[15px]">{c.name}</div>
              <div className="text-[13px] text-muted mt-1">{c.addr}</div>
              <div className="text-[11px] tracking-[0.08em] uppercase text-muted mt-2 font-semibold">
                {c.hours}
              </div>
            </button>
          ))}
        </div>
      )}

      {(mode === "drive" && selectedEvent !== null) ||
      (mode === "walkin" && selectedCentre !== null) ? (
        <div className="mt-8 space-y-5 pt-8 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label="Preferred Date"
              type="date"
              required
              value={preferredDate}
              onChange={setPreferredDate}
            />
            <SelectField
              label="Preferred Time"
              required
              options={[
                "8–10 AM",
                "10 AM–12 PM",
                "12–2 PM",
                "2–4 PM",
                "4–6 PM",
              ]}
              value={preferredSlot}
              onChange={setPreferredSlot}
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
              Any special requirements? (optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold resize-none"
            />
          </div>
        </div>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="text-[12px] tracking-eyebrow uppercase font-semibold text-muted hover:text-gold transition-colors"
        >
          ← Change selection
        </button>
        <button
          type="submit"
          disabled={!canConfirm}
          className="px-8 py-4 bg-gold text-ink text-[13px] tracking-eyebrow uppercase font-semibold hover:bg-[#b89750] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Confirm My Appointment →
        </button>
      </div>
    </form>
  );
}

function ConfirmationStep({
  profile,
  referenceId,
  location,
  date,
  slot,
}: {
  profile: Profile;
  referenceId: string;
  location: { date: string; title: string; loc: string; slots: number };
  date: string;
  slot: string;
}) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 mx-auto rounded-full bg-gold-soft border-[1.5px] border-gold grid place-items-center text-gold">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 12l5 5L20 7" />
        </svg>
      </div>
      <h1 className="font-serif font-bold text-[clamp(32px,4.5vw,44px)] leading-[1.1] mt-8">
        You&apos;re All <em className="italic text-gold">Set.</em>
      </h1>
      <p className="text-muted text-[15px] mt-5 max-w-[500px] mx-auto leading-[1.7]">
        Thank you for choosing to give the gift of life.
      </p>

      <div className="mt-10 text-left bg-canvas border border-border border-t-[3px] border-t-gold p-8">
        <Eyebrow tone="gold" className="mb-5">
          Appointment Summary
        </Eyebrow>
        <div className="space-y-3 text-[14px]">
          {[
            ["Date", date],
            ["Time", slot],
            ["Location", `${location.title} · ${location.loc}`],
            ["Blood Group", profile.bloodGroup || "—"],
            ["Reference", referenceId],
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

      <div className="mt-8 text-left bg-canvas-warm border border-border p-6">
        <Eyebrow className="mb-4">Before Your Visit</Eyebrow>
        <ul className="space-y-2.5">
          {[
            "Drink plenty of water",
            "Eat a healthy meal — avoid fatty foods",
            "Get a good night's sleep",
            "Bring a valid photo ID (Aadhaar, PAN, or Driving Licence)",
            "The donation process takes 15–20 minutes",
          ].map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-[13.5px]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-gold flex-shrink-0 mt-1"
              >
                <path d="M5 12l4 4 10-10" />
              </svg>
              <span className="text-ink">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 text-[13px] text-muted">
        A reminder will be sent to{" "}
        <strong className="text-ink">{profile.phone || "your phone"}</strong> 24 hours before.
      </p>

      <div className="mt-10 flex flex-wrap gap-3 justify-center">
        <ShareButton
          label="Share with Friends"
          variant="gold"
          title="I'm donating blood with CCT"
          text="Join me — register as a blood donor with the Chiranjeevi Charitable Trust."
          url="https://chirotrust.org/give-blood"
        />
        <Link
          href="/"
          className="px-8 py-4 bg-transparent text-ink border border-border hover:border-gold hover:text-gold text-[13px] tracking-eyebrow uppercase font-semibold transition-colors"
        >
          Return Home
        </Link>
      </div>

      <GoldDivider center className="mt-16 mb-8" />

      <div className="bg-canvas-warm border border-border p-6 text-left">
        <p className="text-[14px] text-ink mb-3">
          While you&apos;re giving blood, consider supporting a campaign financially too.
        </p>
        <Link
          href="/donate"
          className="text-[12px] tracking-eyebrow uppercase font-semibold text-gold border-b border-gold pb-0.5 hover:text-ink hover:border-ink transition-colors"
        >
          View Active Campaigns →
        </Link>
      </div>
    </div>
  );
}

function ModeCard({
  active,
  title,
  desc,
  onClick,
}: {
  active: boolean;
  title: string;
  desc: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left p-6 border transition-colors ${
        active
          ? "border-gold bg-gold-soft"
          : "border-border bg-canvas hover:border-gold"
      }`}
    >
      <div className="font-serif font-bold text-[18px] mb-2">{title}</div>
      <div className="text-[13px] text-muted leading-[1.6]">{desc}</div>
    </button>
  );
}

function TextField({
  label,
  type = "text",
  required,
  value,
  onChange,
  prefix,
}: {
  label: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <div className="flex border border-border focus-within:border-gold bg-canvas">
        {prefix && (
          <span className="px-3 flex items-center text-[13px] text-muted font-semibold border-r border-border">
            {prefix}
          </span>
        )}
        <input
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-4 py-3.5 bg-transparent text-[14px] focus:outline-none"
        />
      </div>
    </div>
  );
}

function SelectField({
  label,
  options,
  required,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink mb-2">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <select
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3.5 border border-border bg-canvas text-[14px] focus:outline-none focus:border-gold"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
