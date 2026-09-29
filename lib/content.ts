// Kestrel Attorneys Inc. is a fictional firm: a concept website by CodeLab One.
// Copy follows the Legal Practice Council Code of Conduct, paragraph 7.2:
// no claims of superiority, no comparisons with other firms, no client names, no result guarantees.

export const SITE_URL = "https://kestrel-attorneys.vercel.app";

export const COMPANY = {
  name: "Kestrel Attorneys Inc.",
  short: "Kestrel Attorneys",
  phone: "011 568 2140",
  phoneHref: "tel:+27115682140",
  email: "info@kestrelattorneys.co.za",
  address: "6th Floor, 21 Fredman Drive, Sandton, 2196",
  hours: "Monday to Friday, 08:00 to 17:00",
  whatsapp: "https://wa.me/27115682140",
  codelab: "https://codelabone.co.za/industries/law-firms",
};

export const NAV = [
  { label: "Practice areas", href: "#practice-areas" },
  { label: "Our people", href: "#people" },
  { label: "Fees", href: "#fees" },
  { label: "Insights", href: "#insights" },
];

export type PracticeArea = {
  slug: string;
  numeral: string;
  title: string;
  summary: string;
  matters: string[];
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "commercial",
    numeral: "I",
    title: "Commercial and corporate",
    summary: "Contracts, company structures and transactions for owner-run businesses. We read the fine print so you can make the decision with the full picture in front of you.",
    matters: ["Shareholder and partnership agreements", "Supplier, client and service contracts", "Company formation and restructuring", "Buying or selling a business"],
  },
  {
    slug: "property",
    numeral: "II",
    title: "Property and conveyancing",
    summary: "Transfers, bonds and property disputes, handled by admitted conveyancers. You get a clear timeline and a written breakdown of every cost before transfer starts.",
    matters: ["Property transfers and bond registrations", "Sectional title and body corporate matters", "Lease agreements and evictions", "Sale agreement review before you sign"],
  },
  {
    slug: "employment",
    numeral: "III",
    title: "Employment",
    summary: "Advice for employers and employees on the Labour Relations Act, the Basic Conditions of Employment Act and everything in between, from a contract to a CCMA hearing.",
    matters: ["Employment contracts and policies", "Disciplinary hearings and dismissals", "CCMA conciliation and arbitration", "Retrenchments and restructuring"],
  },
  {
    slug: "litigation",
    numeral: "IV",
    title: "Litigation and disputes",
    summary: "When a dispute cannot be settled, we prepare it properly for court. Before that, we look hard at whether mediation or a negotiated outcome would serve you better.",
    matters: ["Debt recovery and collections", "Contract and commercial disputes", "Urgent applications and interdicts", "Mediation and arbitration"],
  },
  {
    slug: "family",
    numeral: "V",
    title: "Family law",
    summary: "Divorce, children and maintenance matters, handled with discretion and care. We explain your options plainly and keep the process as calm as the law allows.",
    matters: ["Divorce, contested and uncontested", "Parenting plans and care arrangements", "Maintenance claims and variations", "Antenuptial contracts"],
  },
];

export const PEOPLE = [
  { initials: "NM", name: "Naledi Mokoena", role: "Director", focus: "Commercial and corporate", admitted: "Admitted 2006", quals: "BCom LLB (Wits)" },
  { initials: "FT", name: "Francois Theron", role: "Director", focus: "Property and conveyancing", admitted: "Admitted 2009, conveyancer 2011", quals: "LLB (Stellenbosch)" },
  { initials: "PG", name: "Priya Govender", role: "Senior associate", focus: "Employment", admitted: "Admitted 2014", quals: "LLB, LLM Labour Law (UKZN)" },
  { initials: "TS", name: "Tumelo Sithole", role: "Associate", focus: "Litigation and disputes", admitted: "Admitted 2018", quals: "LLB (UP)" },
];

export const FEES = [
  {
    title: "Initial consultation",
    price: "R1 500",
    unit: "excl. VAT, 45 minutes",
    body: "A fixed fee to understand your matter, tell you where you stand and set out the options. If you go ahead, you leave with a written estimate.",
  },
  {
    title: "Fixed fee",
    price: "Quoted upfront",
    unit: "for defined work",
    body: "Contracts, company changes, uncontested divorces and similar work with a clear scope get one agreed price, in writing, before we start.",
  },
  {
    title: "Hourly",
    price: "From R1 200",
    unit: "per hour excl. VAT",
    body: "For disputes and open-ended work. Rates are set per attorney, recorded in six-minute units and itemised on a monthly statement.",
  },
];

export const INSIGHTS = [
  {
    category: "Employment",
    title: "What actually happens at a CCMA conciliation",
    excerpt: "Who attends, how long it takes, what the commissioner does, and how to prepare so the day is not wasted.",
    read: "6 min read",
  },
  {
    category: "Litigation",
    title: "Prescription: the three-year clock on most debts",
    excerpt: "Most ordinary debts expire after three years. Here is when the clock starts, what stops it, and why waiting is expensive.",
    read: "5 min read",
  },
  {
    category: "Property",
    title: "Buying property: who pays what, and when",
    excerpt: "Transfer duty, transfer costs, bond registration and the deposit, set out in the order you will actually pay them.",
    read: "7 min read",
  },
];

// Case matcher: situation, then urgency, then a routed answer.
export const MATCHER_SITUATIONS = [
  { id: "contract", label: "A contract, deal or business agreement", area: "commercial", next: "Send us the agreement and the date you need to sign. We review it, mark the risks in plain English and suggest changes." },
  { id: "company", label: "Starting, restructuring or selling a company", area: "commercial", next: "We map the structure you need, the documents involved and the order they happen in, with a fixed quote where the scope is clear." },
  { id: "property", label: "Buying, selling or renting property", area: "property", next: "We confirm the costs and timeline in writing, then track the transfer or lease through to registration." },
  { id: "work", label: "A problem at work, as employer or employee", area: "employment", next: "We look at the paperwork and the process followed so far, then tell you your position and the realistic options." },
  { id: "money", label: "Someone owes me money, or I am being sued", area: "litigation", next: "We check prescription and the strength of the claim first, then advise whether a demand, settlement or court is the right route." },
  { id: "family", label: "Divorce, children or maintenance", area: "family", next: "We talk you through the process and the likely costs in a private consultation, before anything is filed." },
];

export const MATCHER_URGENCY = [
  { id: "urgent", label: "There is a deadline within 14 days", note: "Deadlines in legal matters can be strict. Book the earliest consultation, and bring every letter, notice or court paper you have received." },
  { id: "soon", label: "It needs attention in the next month or two", note: "Good timing. Early advice usually keeps options open and costs down." },
  { id: "planning", label: "I am planning ahead", note: "Planning ahead is the least expensive way to deal with legal risk. A single consultation is often enough." },
];

export const FAQS = [
  { q: "How much does a first consultation cost?", a: "The initial consultation is a fixed R1 500 excluding VAT for 45 minutes. You will know where you stand and what the next step would cost before you commit to anything." },
  { q: "Will I get a cost estimate before work starts?", a: "Yes. After the first consultation you receive a written estimate or a fixed quote, and we tell you in writing if the scope changes." },
  { q: "Do you only work with businesses?", a: "Most of our work is for owner-run businesses and property owners, but we also act for individuals in employment, property and family matters." },
  { q: "Can we meet online?", a: "Yes. Consultations can happen at our Sandton office or by video call, whichever suits you." },
];
