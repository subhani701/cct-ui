export type Donor = {
  name: string;
  city: string;
  donations: number;
  tier: string;
};

export const donors: Donor[] = [
  { name: "Ravi Kumar", city: "Hyderabad", donations: 28, tier: "Megastar Donor" },
  { name: "Priya Reddy", city: "Vijayawada", donations: 14, tier: "Hero" },
  { name: "Suresh Babu", city: "Guntur", donations: 9, tier: "Guardian" },
  { name: "Lakshmi Devi", city: "Tirupati", donations: 6, tier: "Guardian" },
  { name: "Anil Varma", city: "Visakhapatnam", donations: 22, tier: "Hero" },
  { name: "Kavitha Rao", city: "Warangal", donations: 4, tier: "Life Saver" },
  { name: "Harsha Vardhan", city: "Nellore", donations: 52, tier: "Legend" },
  { name: "Madhavi Menon", city: "Kakinada", donations: 3, tier: "Life Saver" },
  { name: "Venkat Naidu", city: "Hyderabad", donations: 18, tier: "Hero" },
  { name: "Sita Mahalakshmi", city: "Vijayawada", donations: 11, tier: "Guardian" },
];

export const cityRanks = [
  { rank: 1, city: "Hyderabad", units: 2480, raised: 1240000, pct: 100 },
  { rank: 2, city: "Vijayawada", units: 1930, raised: 965000, pct: 78 },
  { rank: 3, city: "Guntur", units: 1580, raised: 790000, pct: 64 },
  { rank: 4, city: "Tirupati", units: 1290, raised: 645000, pct: 52 },
  { rank: 5, city: "Visakhapatnam", units: 1140, raised: 570000, pct: 46 },
  { rank: 6, city: "Warangal", units: 940, raised: 470000, pct: 38 },
  { rank: 7, city: "Nellore", units: 770, raised: 385000, pct: 31 },
  { rank: 8, city: "Kakinada", units: 590, raised: 295000, pct: 24 },
];

export type Campaign = {
  slug: string;
  tag: string;
  tagStyle: "featured" | "urgent" | "active";
  title: string;
  desc: string;
  raised: number;
  goal: number;
  pct: number;
  donors: number;
  daysLeft?: number;
  accent?: "red" | "amber" | "green" | "gold";
};

export const campaigns: Campaign[] = [
  {
    slug: "thalassemia-fund",
    tag: "Featured",
    tagStyle: "featured",
    title: "Thalassemia Children's Fund",
    desc: "Lifelong transfusions, iron-chelation therapy, and family support for 240+ children across AP & Telangana.",
    raised: 840000,
    goal: 1200000,
    pct: 70,
    donors: 1240,
    daysLeft: 142,
    accent: "red",
  },
  {
    slug: "platelet-separator-guntur",
    tag: "Urgent",
    tagStyle: "urgent",
    title: "Platelet Separator — Guntur",
    desc: "A dedicated apheresis unit for Guntur District Hospital. Equipment that saves dengue, cancer, and trauma patients.",
    raised: 540000,
    goal: 1800000,
    pct: 30,
    donors: 418,
    daysLeft: 98,
    accent: "amber",
  },
  {
    slug: "mobile-blood-bank",
    tag: "Active",
    tagStyle: "active",
    title: "Mobile Blood Bank — Rural AP",
    desc: "A mobile collection unit reaching 18 rural sub-districts with screening, storage, and emergency transfusion capacity.",
    raised: 1120000,
    goal: 1400000,
    pct: 80,
    donors: 2108,
    daysLeft: 45,
    accent: "green",
  },
];

export const campaignBySlug = (slug: string) =>
  campaigns.find((c) => c.slug === slug);

export const recentContributors = [
  { name: "Ravi Kumar", amount: 2500, ago: "2 hrs ago" },
  { name: "Anonymous", amount: 10000, ago: "3 hrs ago" },
  { name: "Priya Reddy", amount: 500, ago: "5 hrs ago" },
  { name: "Anonymous", amount: 1000, ago: "1 day ago" },
  { name: "Suresh Babu", amount: 5000, ago: "1 day ago" },
  { name: "Lakshmi Devi", amount: 250, ago: "2 days ago" },
  { name: "Anonymous", amount: 25000, ago: "2 days ago" },
  { name: "Harsha Vardhan", amount: 2500, ago: "3 days ago" },
];

export type EventType = "blood" | "fundraiser" | "awareness";

export type CCTEvent = {
  slug: string;
  date: string;
  dateFull: string;
  time: string;
  tag: string;
  type: EventType;
  title: string;
  loc: string;
  venues: string[];
  city: string;
  desc: string;
  slots: string;
  slotsLeft: number;
  ticketPrice?: string;
};

export const events: CCTEvent[] = [
  {
    slug: "birthday-drive",
    date: "Apr 20",
    dateFull: "April 20, 2026",
    time: "8:00 AM – 6:00 PM",
    tag: "Flagship",
    type: "blood",
    title: "Megastar's Birthday Grand Drive 2026",
    loc: "5 Venues, Hyderabad",
    venues: ["HITEC City", "Film Nagar", "Jubilee Hills", "Secunderabad", "LB Nagar"],
    city: "Hyderabad",
    desc: "CCT's annual flagship drive. Target: 1,500 units across the city in a single day. Open to all blood groups; pre-registration encouraged.",
    slots: "142 slots remaining",
    slotsLeft: 142,
  },
  {
    slug: "vjw-camp",
    date: "Apr 22",
    dateFull: "April 22, 2026",
    time: "9:00 AM – 4:00 PM",
    tag: "City Drive",
    type: "blood",
    title: "Vijayawada Fan Club Grand Camp",
    loc: "Vijayawada, AP",
    venues: ["KGH Hospital, Vijayawada"],
    city: "Vijayawada",
    desc: "Regional camp led by the Vijayawada fan network. Target: 600 units. Free health screenings included for all registered donors.",
    slots: "210 slots remaining",
    slotsLeft: 210,
  },
  {
    slug: "gala",
    date: "Apr 28",
    dateFull: "April 28, 2026",
    time: "6:30 PM – 10:00 PM",
    tag: "Fundraiser",
    type: "fundraiser",
    title: "Film Screening & Charity Gala",
    loc: "Prasads IMAX",
    venues: ["Prasads IMAX, Hyderabad"],
    city: "Hyderabad",
    desc: "An evening of cinema and patronage. All proceeds fund the platelet separator machine for a district hospital in Guntur.",
    slots: "48 seats remaining",
    slotsLeft: 48,
    ticketPrice: "₹2,500",
  },
  {
    slug: "sight-walk",
    date: "May 4",
    dateFull: "May 4, 2026",
    time: "7:00 AM – 10:00 AM",
    tag: "Awareness",
    type: "awareness",
    title: "Walk for Sight — Eye Donation Drive",
    loc: "Jubilee Hills Club",
    venues: ["Jubilee Hills Club, Hyderabad"],
    city: "Hyderabad",
    desc: "2km awareness walk. Pledge your eyes on the spot. Bring your family.",
    slots: "80 slots remaining",
    slotsLeft: 80,
  },
];

export const eventBySlug = (slug: string) => events.find((e) => e.slug === slug);

export function formatIndian(n: number): string {
  const s = Math.round(n).toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  const withCommas = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return withCommas + "," + last3;
}
