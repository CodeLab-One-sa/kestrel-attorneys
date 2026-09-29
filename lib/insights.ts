// Insight articles. General information for South African readers, not legal advice.

export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  read: string;
  published: string; // ISO date
  sections: { heading: string; paragraphs: string[] }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "what-happens-at-a-ccma-conciliation",
    category: "Employment",
    title: "What actually happens at a CCMA conciliation",
    excerpt: "Who attends, how long it takes, what the commissioner does, and how to prepare so the day is not wasted.",
    read: "6 min read",
    published: "2026-08-18",
    sections: [
      {
        heading: "Why conciliation comes first",
        paragraphs: [
          "Most disputes referred to the CCMA, including unfair dismissal disputes, must go through conciliation before anything else happens. Conciliation is a meeting run by a CCMA commissioner whose job is to help the employer and employee reach an agreement.",
          "The commissioner does not decide who is right. There is no ruling at the end of a conciliation. The only possible outcomes are a settlement both parties sign, or a certificate stating that the dispute remains unresolved.",
        ],
      },
      {
        heading: "Timing",
        paragraphs: [
          "An unfair dismissal dispute must be referred within 30 days of the dismissal. Unfair labour practice disputes must be referred within 90 days. Late referrals need an application for condonation, which is not automatically granted.",
          "Once a dispute is referred, the CCMA must try to resolve it through conciliation within 30 days, unless the parties agree to extend that period.",
        ],
      },
      {
        heading: "Who can attend",
        paragraphs: [
          "An employee can attend personally or be represented by an official or member of their trade union. An employer can be represented by a director or employee, or by an official of an employers' organisation it belongs to.",
          "Attorneys and candidate attorneys may not represent either side at conciliation. That is why preparation beforehand matters: the person in the room needs to know the facts, the documents and the limits of what they may agree to.",
        ],
      },
      {
        heading: "How the meeting runs",
        paragraphs: [
          "The commissioner usually starts with both parties together, explains the process and then asks each side to set out its position. After that, the commissioner often meets each party separately to test positions and explore a settlement.",
          "What is said in conciliation is confidential and without prejudice. It cannot be used as evidence if the dispute later goes to arbitration or the Labour Court. That allows both sides to speak openly about a possible settlement.",
        ],
      },
      {
        heading: "If there is no settlement",
        paragraphs: [
          "The commissioner issues a certificate of outcome confirming that the dispute was not resolved. Depending on the type of dispute, the next step is arbitration at the CCMA or a referral to the Labour Court. Unfair dismissal disputes about misconduct or incapacity generally go to arbitration.",
          "Legal representation is allowed at most arbitrations. For dismissals relating to conduct or capacity, an attorney may only appear with the consent of the parties and the commissioner, or if the commissioner decides it would be unreasonable to expect a party to manage without one.",
        ],
      },
      {
        heading: "How to prepare",
        paragraphs: [
          "Bring the contract of employment, the relevant policies, the notice of the disciplinary hearing, the minutes or outcome, and any correspondence about the dismissal. Decide in advance what a realistic settlement looks like for you, and make sure whoever attends has the authority to agree to it.",
          "Most matters that settle do so at conciliation. Going in prepared is usually the least expensive way to end a dispute.",
        ],
      },
    ],
  },
  {
    slug: "prescription-the-three-year-clock-on-most-debts",
    category: "Litigation",
    title: "Prescription: the three-year clock on most debts",
    excerpt: "Most ordinary debts expire after three years. Here is when the clock starts, what stops it, and why waiting is expensive.",
    read: "5 min read",
    published: "2026-07-28",
    sections: [
      {
        heading: "What prescription means",
        paragraphs: [
          "Under the Prescription Act of 1969, a debt is extinguished if the creditor does not enforce it within a set period. Once a debt has prescribed, the debtor can raise prescription as a complete defence, and the claim fails however strong it was on the merits.",
          "In this context \"debt\" is a wide idea. It covers unpaid invoices and loans, but also claims for damages and most other obligations that one party owes another.",
        ],
      },
      {
        heading: "The periods",
        paragraphs: [
          "Thirty years for judgment debts, debts secured by a mortgage bond and taxation debts. Fifteen years for certain debts owed to the State arising from loans or the sale or lease of land. Six years for debts arising from a bill of exchange, another negotiable instrument or a notarial contract. Three years for every other debt.",
          "The three-year period is the one that catches most businesses, because it applies to ordinary commercial claims such as unpaid accounts and breach of contract.",
        ],
      },
      {
        heading: "When the clock starts",
        paragraphs: [
          "Prescription starts running as soon as the debt is due. A debt is not treated as due until the creditor knows who the debtor is and the facts from which the debt arises, or could have learned them by taking reasonable care.",
          "That second part matters. Not knowing about a claim only helps if you could not reasonably have found out.",
        ],
      },
      {
        heading: "What stops or delays it",
        paragraphs: [
          "Prescription is interrupted when the debtor acknowledges the debt, expressly or by conduct such as a part payment. It is also interrupted by serving a summons or other court process claiming payment. After an acknowledgement, the full period starts running again.",
          "In some situations prescription is delayed rather than interrupted, for example while the creditor is a minor, or while the debtor is outside South Africa. The period is then extended so that it cannot end until a year after the impediment falls away.",
        ],
      },
      {
        heading: "Claims against the State",
        paragraphs: [
          "Claims against organs of state have an additional requirement. Written notice of the claim must usually be given within six months of the debt becoming due, before proceedings can be instituted. Missing that notice period can be fatal to an otherwise valid claim.",
        ],
      },
      {
        heading: "What to do",
        paragraphs: [
          "If money is owed to you and more than a couple of years have passed, do not wait for the debtor to come round. Get a letter of demand out, and ask whether summons should be issued to interrupt prescription. The cost of acting early is small compared with losing the claim altogether.",
        ],
      },
    ],
  },
  {
    slug: "buying-property-who-pays-what-and-when",
    category: "Property",
    title: "Buying property: who pays what, and when",
    excerpt: "Transfer duty, transfer costs, bond registration and the deposit, set out in the order you will actually pay them.",
    read: "7 min read",
    published: "2026-09-08",
    sections: [
      {
        heading: "Signing the offer to purchase",
        paragraphs: [
          "Everything starts with the offer to purchase. Once both parties sign it, it is a binding agreement, subject to any suspensive conditions such as bond approval or the sale of your current home. Read it carefully, or have it reviewed, before you sign.",
          "If a deposit is required, it is usually paid into the transferring attorney's trust account shortly after signature and held there until registration.",
        ],
      },
      {
        heading: "Bond approval and guarantees",
        paragraphs: [
          "If you are financing the purchase, the bank approves the bond and appoints its own bond attorney. Once the bond documents are signed, the bank issues guarantees to the transferring attorney for the balance of the purchase price, payable on registration.",
        ],
      },
      {
        heading: "Transfer duty",
        paragraphs: [
          "Transfer duty is a tax paid by the buyer to SARS. It is calculated on a sliding scale on the purchase price. For purchases from 1 April 2026, no transfer duty is payable on properties up to R1 210 000, and the rate increases in bands above that.",
          "If the seller is a VAT vendor selling in the course of its business, the purchase usually attracts VAT instead of transfer duty. The transferring attorney confirms which applies, and transfer duty must be paid before the documents can be lodged.",
        ],
      },
      {
        heading: "Transfer costs and bond costs",
        paragraphs: [
          "The buyer pays the transferring attorney's fee, calculated on the guideline tariff, plus Deeds Office fees and postage and petties. If there is a bond, the buyer also pays the bond attorney's fee and the related Deeds Office fees.",
          "These amounts are usually requested shortly after the transfer documents are signed, because they must be paid before lodgement.",
        ],
      },
      {
        heading: "What the seller pays",
        paragraphs: [
          "The seller pays the estate agent's commission, usually on registration, and the costs of cancelling any existing bond. The seller also pays for the compliance certificates required for the property, such as the electrical certificate, and for the rates clearance certificate from the municipality.",
        ],
      },
      {
        heading: "Lodgement and registration",
        paragraphs: [
          "When all documents are signed, guarantees are in place and the clearance certificates and transfer duty receipt are ready, the documents are lodged at the Deeds Office. Registration usually follows about eight to ten working days after lodgement. On registration, you become the owner and the seller is paid.",
          "From signature of the offer to purchase to registration, a typical transfer takes about eight to twelve weeks.",
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
