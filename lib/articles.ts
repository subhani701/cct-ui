export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "pullquote"; text: string; attribution?: string }
  | { type: "stat"; label: string; value: string }
  | { type: "heading"; text: string };

export type Article = {
  slug: string;
  category: "Impact Story" | "News" | "Guest Article" | "Podcast";
  title: string;
  excerpt: string;
  author: string;
  authorBio: string;
  date: string;
  readTime: string;
  heroPhoto: string;
  content: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "9-5-lakh-story",
    category: "Impact Story",
    title:
      "The 9.5 Lakh Story: How CCT Built India's Largest Fan-Driven Blood Network",
    excerpt:
      "What started as one man's response to a crisis has become a movement spanning two states, 28,000 active donors, and a model that global institutions are beginning to study.",
    author: "CCT Editorial",
    authorBio:
      "The editorial team at the Chiranjeevi Charitable Trust publishes quarterly impact stories and long-form reporting on humanitarian work across India.",
    date: "April 10, 2026",
    readTime: "8 min read",
    heroPhoto: "Panoramic shot of a blood donation camp with hundreds of people",
    content: [
      {
        type: "paragraph",
        text: "What started as one man's response to a blood shortage crisis in 1998 has grown into a movement that spans two states, 28,000 active donors, and a model that humanitarian organisations worldwide are beginning to study.",
      },
      {
        type: "paragraph",
        text: "Megastar Chiranjeevi founded the Chiranjeevi Charitable Trust at a time when Andhra Pradesh faced chronic blood shortages. Hospitals routinely turned away patients. Families were forced to find donors on their own, often in the middle of medical emergencies.",
      },
      {
        type: "pullquote",
        text: "The true measure of a hero is not on screen — it is in the lives they touch off it.",
        attribution: "Megastar Chiranjeevi",
      },
      {
        type: "paragraph",
        text: "What made CCT different from day one was the fan network. Instead of building a traditional charity infrastructure — offices, salaried coordinators, marketing departments — Chiranjeevi activated an existing community. Millions of film fans across every district, every mandal, every village. He gave them a purpose beyond fandom.",
      },
      {
        type: "heading",
        text: "Two decades of compounding",
      },
      {
        type: "paragraph",
        text: "The Trust's approach was simple. Cell-level fan clubs organised drives in their own neighbourhoods. CCT provided medical logistics and storage. Partner hospitals took the supply. The loop closed, and kept closing, for twenty-odd years.",
      },
      { type: "stat", label: "Blood Units Collected", value: "9,50,000+" },
      { type: "stat", label: "Lives Saved", value: "4,700+" },
      { type: "stat", label: "Active Donors", value: "28,000+" },
      {
        type: "paragraph",
        text: "Today, CCT operates a statewide network of blood collection, storage, and distribution. Partner hospitals across AP and Telangana rely on CCT as a critical part of their blood supply chain. The ledger is public. The audit trail is independent.",
      },
      {
        type: "heading",
        text: "What comes next",
      },
      {
        type: "paragraph",
        text: "With FCRA approval secured in November 2025, the next chapter is global. The Indian diaspora — in the US, UK, UAE, and beyond — can now contribute financially to a trust whose operational credibility is beyond question.",
      },
      {
        type: "paragraph",
        text: "9.5 lakh units. That number is not a target that was set and hit. It is the accumulated result of two decades of showing up, every single day, in every single district. It is the number that proves what a community can do when a leader gives them permission to care.",
      },
    ],
  },
  {
    slug: "fcra-approval",
    category: "News",
    title: "CCT Receives FCRA Approval — A New Chapter for Global Giving",
    excerpt:
      "After an 18-month review, the Ministry of Home Affairs has formally cleared CCT to receive foreign contributions.",
    author: "CCT",
    authorBio:
      "Official communications from the Chiranjeevi Charitable Trust administration.",
    date: "November 18, 2025",
    readTime: "4 min read",
    heroPhoto: "Documents on a wooden desk with a wax seal, shallow depth, B&W",
    content: [
      {
        type: "paragraph",
        text: "On November 17, 2025, the Ministry of Home Affairs of the Government of India granted the Chiranjeevi Charitable Trust formal approval under the Foreign Contribution (Regulation) Act (FCRA), concluding an eighteen-month review of the Trust's governance, audit history, and programmatic impact.",
      },
      {
        type: "paragraph",
        text: "The FCRA clearance authorises CCT to legally receive and deploy foreign contributions — from individual donors in the diaspora, from international foundations, and from corporate CSR partners outside India — for the charitable purposes stated in the Trust deed.",
      },
      {
        type: "heading",
        text: "What this changes",
      },
      {
        type: "paragraph",
        text: "Prior to this approval, foreign-origin donations could not legally be accepted. Diaspora supporters wishing to contribute were limited to giving through overseas intermediaries, or to routing funds via domestic relatives — both imperfect, both inefficient.",
      },
      {
        type: "paragraph",
        text: "Starting December 2025, CCT will accept direct contributions via a designated FCRA account at the State Bank of India, New Delhi Main Branch, as required by law. All foreign funds will be routed through this single account and reported quarterly to the Ministry.",
      },
      {
        type: "pullquote",
        text: "The approval is a compliance milestone. The work remains the same.",
      },
      {
        type: "paragraph",
        text: "For Indian donors, nothing changes operationally. Domestic contributions continue to qualify for 80G exemption and flow through CCT's existing account structure.",
      },
    ],
  },
  {
    slug: "diaspora-giving",
    category: "Guest Article",
    title: "Why India's Diaspora Is the Next Frontier for Charitable Giving",
    excerpt:
      "$110 billion in annual remittances. A fraction of that is philanthropic. The opportunity — and the obligation — is enormous.",
    author: "Dr. Anand Rao",
    authorBio:
      "Dr. Anand Rao is a senior fellow at the Centre for Social Impact Studies and writes on diaspora philanthropy and institutional giving in South Asia.",
    date: "March 28, 2026",
    readTime: "10 min read",
    heroPhoto: "World map with a filament of light tracing back to India, B&W",
    content: [
      {
        type: "paragraph",
        text: "Every year, the Indian diaspora sends home approximately $110 billion in remittances — the highest in the world, ahead of China, ahead of Mexico, ahead of the Philippines. Almost all of it flows to family members.",
      },
      {
        type: "paragraph",
        text: "A tiny, almost negligible fraction of that flow reaches Indian charitable institutions. Estimates vary, but a conservative figure puts diaspora philanthropy to India at under two percent of the remittance total.",
      },
      { type: "stat", label: "Annual Indian Remittances", value: "$110B" },
      { type: "stat", label: "Going to Indian Charities", value: "<2%" },
      {
        type: "paragraph",
        text: "The gap is not about intent. Every survey of diaspora attitudes shows deep, often urgent, concern for social problems in India. The gap is about institutional trust, regulatory access, and the design of the giving experience.",
      },
      {
        type: "heading",
        text: "Three barriers",
      },
      {
        type: "paragraph",
        text: "First, regulation. Until an institution is FCRA-cleared, foreign donations are not legally permitted, and the channels that exist are cumbersome. Second, verification. Diaspora donors are physically removed from outcomes and want auditable proof of impact — not marketing claims. Third, design. Most Indian charity websites are unchanged from 2010, and donors accustomed to slick Western giving platforms find them either confusing or untrustworthy.",
      },
      {
        type: "pullquote",
        text: "Diaspora donors are not asking for less rigour. They are asking for more.",
      },
      {
        type: "paragraph",
        text: "The opportunity is enormous because the solution is structural. An institution with (a) FCRA clearance, (b) a public audit trail, and (c) a premium digital presence can capture a disproportionate share of diaspora giving. There is no oversupply of such institutions in India today.",
      },
      {
        type: "paragraph",
        text: "The Chiranjeevi Charitable Trust — with its twenty-year operational record, its November 2025 FCRA approval, and its newly redesigned digital presence — is an early example of what this next-generation Indian institution can look like. There will be others. There should be many more.",
      },
    ],
  },
];

export const articleBySlug = (slug: string) =>
  articles.find((a) => a.slug === slug);
