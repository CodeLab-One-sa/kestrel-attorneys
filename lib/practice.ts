// Detail content for each practice area page. General information, written for clients, LPC paragraph 7.2 compliant.

export type AreaDetail = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  services: { title: string; body: string }[];
  process: { title: string; body: string }[];
  fees: string;
  faqs: { q: string; a: string }[];
};

export const AREA_DETAILS: Record<string, AreaDetail> = {
  commercial: {
    slug: "commercial",
    metaTitle: "Commercial and corporate attorneys in Sandton",
    metaDescription: "Shareholder agreements, commercial contracts, company restructuring and business sales for owner-run businesses in Gauteng. Fixed quotes for defined work.",
    intro: [
      "Most business disputes start with a contract that was signed in a hurry, or an arrangement between shareholders that was never written down. Our commercial practice exists to deal with those risks before they cost you.",
      "We work mainly with owner-run businesses: companies where the people signing the agreements are the people who carry the consequences. We read the fine print, explain it in plain language and suggest the changes worth fighting for.",
    ],
    services: [
      { title: "Shareholder and partnership agreements", body: "Who decides what, how shares are valued, what happens when a shareholder wants out, dies or stops pulling their weight." },
      { title: "Commercial contracts", body: "Supply, service, distribution and client agreements drafted from scratch or reviewed before you sign, with the real risks marked." },
      { title: "Company formation and restructuring", body: "New companies, share issues, holding structures, Memorandums of Incorporation and the CIPC filings that go with them." },
      { title: "Buying or selling a business", body: "Due diligence, sale of shares or sale of business agreements, warranties, restraints and the closing process." },
      { title: "Restraints of trade and confidentiality", body: "Protecting clients, staff and know-how with restraints that are drafted to be enforceable, not merely intimidating." },
    ],
    process: [
      { title: "Initial consultation", body: "45 minutes to understand the deal or the problem, the people involved and the timeline." },
      { title: "Written scope and quote", body: "A fixed quote where the work is defined, or a written estimate where it is not." },
      { title: "Drafting and negotiation", body: "We draft or mark up the documents and, if you want us to, negotiate the points that matter directly with the other side." },
      { title: "Signature and filing", body: "Signing arrangements, CIPC filings and a clean final set of documents for your records." },
    ],
    fees: "Most commercial work has a clear scope and is done on a fixed quote agreed in writing before we start. Negotiations with an uncertain length are billed hourly with a written estimate.",
    faqs: [
      { q: "Do we really need a shareholders agreement?", a: "The Companies Act and your Memorandum of Incorporation cover the basics, but they do not deal with the questions that cause most disputes between owners: valuation, exits, deadlock and non-performance. A shareholders agreement does." },
      { q: "Can you review a contract the other side has drafted?", a: "Yes, and this is a large part of our work. We mark the clauses that carry real risk for you, explain why, and suggest wording you can send back." },
      { q: "How long does a business sale take?", a: "It depends on the size of the business and the due diligence required, but a straightforward sale of a small company usually takes six to twelve weeks from signed heads of terms." },
    ],
  },
  property: {
    slug: "property",
    metaTitle: "Conveyancing and property attorneys in Sandton",
    metaDescription: "Property transfers, bond registrations, sectional title and lease matters in Gauteng. Written cost breakdown before transfer starts. Admitted conveyancers.",
    intro: [
      "Property transactions involve large amounts of money, strict Deeds Office procedures and several parties who all need to do their part on time. Our conveyancers keep the process moving and keep you informed at every stage.",
      "Before a transfer starts you receive a written breakdown of every cost: our fee on the guideline tariff, Deeds Office fees, transfer duty and the other amounts you will actually pay.",
    ],
    services: [
      { title: "Property transfers", body: "Registration of transfer for sellers, buyers and developers, from signed offer to purchase to registration in the Deeds Office." },
      { title: "Bond registrations and cancellations", body: "Registering new bonds for buyers and cancelling existing bonds for sellers, coordinated with the banks involved." },
      { title: "Sale agreement review", body: "Reviewing an offer to purchase before you sign it, including suspensive conditions, occupation and voetstoots clauses." },
      { title: "Sectional title and body corporate matters", body: "Advice on conduct rules, levies, exclusive use areas and disputes within schemes." },
      { title: "Leases and evictions", body: "Commercial and residential leases, and eviction proceedings that follow the Prevention of Illegal Eviction Act correctly." },
    ],
    process: [
      { title: "Instruction and cost breakdown", body: "We receive the signed offer to purchase and send you a written breakdown of all costs." },
      { title: "Documents and compliance", body: "Signing of transfer documents, rates clearance, compliance certificates and bank guarantees." },
      { title: "Lodgement", body: "Transfer and bond documents are lodged together at the Deeds Office once everything is in place." },
      { title: "Registration", body: "Registration usually follows about eight to ten working days after lodgement, and we confirm it the same day." },
    ],
    fees: "Conveyancing fees are calculated on the guideline tariff and depend on the purchase price. You receive the full figure, including Deeds Office fees and transfer duty, in writing before transfer starts.",
    faqs: [
      { q: "Who chooses the conveyancer?", a: "The seller usually appoints the transferring attorney, while the buyer's bank appoints the bond attorney. Buyers can still ask their own attorney to review the sale agreement before they sign." },
      { q: "How long does a transfer take?", a: "A typical transfer takes eight to twelve weeks from signature of the offer to purchase, depending on bond approval, clearance certificates and how quickly documents are signed." },
      { q: "Is transfer duty payable on every purchase?", a: "No. SARS sets a threshold below which no transfer duty is payable, and a VAT vendor selling property usually charges VAT instead of transfer duty. We confirm which applies to your purchase." },
    ],
  },
  employment: {
    slug: "employment",
    metaTitle: "Employment and labour attorneys in Sandton",
    metaDescription: "Employment contracts, disciplinary hearings, dismissals, CCMA and Labour Court matters for employers and employees in Gauteng.",
    intro: [
      "South African labour law protects fairness in both the reason for a dismissal and the process followed. Most disputes we see are lost on process, which means most of them could have been avoided with advice at the right time.",
      "We act for employers and for employees. Either way, we tell you honestly where you stand under the Labour Relations Act and the Basic Conditions of Employment Act, and what a realistic outcome looks like.",
    ],
    services: [
      { title: "Contracts and policies", body: "Employment contracts, restraints, disciplinary codes and workplace policies that match how your business actually operates." },
      { title: "Disciplinary processes", body: "Advice on charges, chairing or representation at hearings, and making sure the process is fair before a decision is taken." },
      { title: "Dismissals and retrenchments", body: "Misconduct, incapacity and operational requirements dismissals, including the consultation required for retrenchments." },
      { title: "CCMA and bargaining councils", body: "Preparing parties for conciliation, and representing clients at arbitration where legal representation is permitted." },
      { title: "Labour Court", body: "Reviews of arbitration awards, unfair dismissal claims referred to the Labour Court and urgent applications." },
    ],
    process: [
      { title: "Initial consultation", body: "We look at the contract, the documents and the steps already taken, and give you our view." },
      { title: "Strategy", body: "Whether to settle, proceed with a process or defend a referral, with the likely costs of each route." },
      { title: "Process or representation", body: "We run or support the internal process, or prepare you for the CCMA or bargaining council." },
      { title: "Outcome and follow-up", body: "Settlement agreements, awards and any review or enforcement steps that follow." },
    ],
    fees: "Contracts and policies are usually done on a fixed quote. Disciplinary matters and disputes are billed hourly against a written estimate, updated if the matter changes.",
    faqs: [
      { q: "Can an attorney represent me at CCMA conciliation?", a: "No. The CCMA rules do not allow legal practitioners to represent parties at conciliation. We prepare you for it beforehand so you know what to expect and what to say." },
      { q: "What about arbitration?", a: "Legal representation is allowed at most arbitrations. For dismissals relating to conduct or capacity it needs the consent of the parties and the commissioner, or the commissioner's decision that representation is reasonable in the circumstances." },
      { q: "How long do I have to refer an unfair dismissal?", a: "An unfair dismissal dispute must be referred to the CCMA or bargaining council within 30 days of the dismissal. Late referrals need condonation, which is not guaranteed." },
    ],
  },
  litigation: {
    slug: "litigation",
    metaTitle: "Litigation and dispute resolution attorneys in Sandton",
    metaDescription: "Debt recovery, contract disputes, urgent applications, mediation and arbitration in Gauteng. Honest advice on whether a matter should go to court at all.",
    intro: [
      "Litigation is expensive, slow and uncertain, even when you are in the right. Our first job is to tell you honestly whether court is the right place for your dispute, and what it is likely to cost to get there.",
      "When a dispute does need to go to court, we prepare it thoroughly and run it efficiently, briefing counsel where the matter calls for it.",
    ],
    services: [
      { title: "Debt recovery", body: "Letters of demand, summons, default judgments and enforcement, with prescription checked before anything else." },
      { title: "Contract and commercial disputes", body: "Breach of contract, damages claims and disputes between shareholders, suppliers and clients." },
      { title: "Urgent applications and interdicts", body: "When waiting is not an option: preventing harm, protecting property or enforcing a restraint." },
      { title: "Mediation and arbitration", body: "Private, faster routes to resolution when both parties are willing, with outcomes that can be made binding." },
      { title: "Defending claims", body: "Assessing a claim against you, preparing a defence and exploring settlement where it makes commercial sense." },
    ],
    process: [
      { title: "Assessment", body: "We check prescription, the evidence and the strength of the claim or defence." },
      { title: "Advice on the route", body: "Demand, negotiation, mediation or court, with an estimate of cost and time for each." },
      { title: "Pleadings and preparation", body: "Drafting the papers, discovery and briefing counsel if the matter goes to trial." },
      { title: "Resolution and enforcement", body: "Settlement, judgment or award, and the steps needed to actually recover what is owed." },
    ],
    fees: "Litigation is billed hourly against a written estimate for each stage of the matter. Where costs are awarded against the other side, they rarely cover the full amount, and we explain why at the start.",
    faqs: [
      { q: "Is it worth suing for a small amount?", a: "Sometimes not. For smaller claims, the Small Claims Court or a well-drafted letter of demand may be more sensible than High Court or Magistrate's Court litigation. We will tell you honestly." },
      { q: "What is prescription?", a: "Most ordinary debts become unenforceable if they are not claimed within three years, with longer periods for judgment debts and debts secured by a bond. Checking this is the first thing we do." },
      { q: "Do I need an advocate?", a: "Not always. Attorneys can appear in the Magistrate's Courts and, with the right of appearance, in the High Court. For trials and complex arguments we usually recommend briefing counsel." },
    ],
  },
  family: {
    slug: "family",
    metaTitle: "Family law and divorce attorneys in Sandton",
    metaDescription: "Divorce, parenting plans, maintenance and antenuptial contracts in Gauteng, handled with discretion. Plain explanations of your options and likely costs.",
    intro: [
      "Family matters are personal, often painful and usually urgent for the people involved. We handle them with discretion and explain your options plainly, so that you can make decisions with a clear head.",
      "Where children are involved, the law puts their best interests first, and so do we. Wherever it is possible, we work towards agreements that both parents can live with.",
    ],
    services: [
      { title: "Divorce", body: "Uncontested divorces on a settlement agreement, and contested divorces where agreement cannot be reached." },
      { title: "Parenting plans and care arrangements", body: "Care, contact and guardianship arrangements, including parenting plans made an order of court." },
      { title: "Maintenance", body: "Claims for child and spousal maintenance, and applications to increase or reduce existing orders." },
      { title: "Antenuptial contracts", body: "Choosing the right marital regime and registering an antenuptial contract before the wedding." },
    ],
    process: [
      { title: "Private consultation", body: "A confidential conversation about your circumstances, your concerns and what you want to achieve." },
      { title: "Options and costs", body: "The routes available to you, from settlement to litigation, with an honest estimate for each." },
      { title: "Agreement or proceedings", body: "Negotiating a settlement or parenting plan, or issuing and defending proceedings where necessary." },
      { title: "Finalisation", body: "Court orders, divorce decrees and the practical steps that follow, such as property transfers." },
    ],
    fees: "Uncontested divorces and antenuptial contracts are usually done on a fixed quote. Contested matters are billed hourly with a written estimate for each stage.",
    faqs: [
      { q: "How long does an uncontested divorce take?", a: "Once the settlement agreement is signed, an uncontested divorce is usually finalised within a few weeks to a few months, depending on the court's roll." },
      { q: "What is an antenuptial contract?", a: "It is an agreement signed before a notary before the wedding that sets out how your estates are treated during the marriage. Without one, you are married in community of property." },
      { q: "Can maintenance orders be changed?", a: "Yes. Either party can apply to the maintenance court to vary an order when circumstances change significantly, for example a change in income." },
    ],
  },
};
