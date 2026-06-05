export interface NewsArticle {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
}

export const news: NewsArticle[] = [
  {
    slug: "verifybusiness-now-covers-20-countries",
    category: "VerifyBusiness News",
    date: "May 2026",
    title: "Launch: VerifyBusiness Now Covers 20+ Countries",
    excerpt: "We are proud to announce our expanded network of certified field verifiers across Africa, Europe, and Asia.",
    content: "VerifyBusiness.com today announced the expansion of its certified field verifier network to over 20 countries across Africa, Europe, and Asia. The expansion covers new markets in East Africa, Southern Africa, and Southeast Asia, bringing our total coverage to 23 countries. This milestone represents a significant step in our mission to make trustworthy business verification accessible to any company doing cross-border business.",
  },
  {
    slug: "fictitious-supplier-scams-west-africa",
    category: "Fraud Alerts",
    date: "May 2026",
    title: "Fraud Alert: Rise of Fictitious Supplier Scams in West Africa",
    excerpt: "Our team has identified a new pattern of supplier fraud affecting importers in the UEMOA zone.",
    content: "VerifyBusiness analysts have identified a significant increase in fictitious supplier fraud targeting importers sourcing goods from the UEMOA zone. The pattern involves sophisticated use of forged business registration documents, fake bank guarantee letters, and professional-looking websites that mimic legitimate trading companies. Importers have reported losses ranging from $20,000 to over $500,000 CAD. We urge all companies sourcing from West Africa to conduct pre-transactional verification before releasing any advance payments.",
  },
  {
    slug: "africa-canada-trade-forum-2026",
    category: "Events",
    date: "June 2026",
    title: "VerifyBusiness to Speak at Africa–Canada Trade Forum",
    excerpt: "Our founder will present on business verification best practices at the upcoming summit in Montreal.",
    content: "VerifyBusiness.com founder Geraude K. will present at the Africa–Canada Trade Forum in Montreal in June 2026. The session, titled 'Verify Before You Sign: Building Trust in Africa–Canada Trade', will address the practical steps businesses can take to protect themselves from fraud in cross-border transactions. The forum brings together over 300 trade professionals, government representatives, and business leaders from across both regions.",
  },
  {
    slug: "new-compliance-requirements-2026",
    category: "Regulation Updates",
    date: "April 2026",
    title: "What the New FINTRAC Guidelines Mean for Canadian Importers",
    excerpt: "Canada's updated anti-money laundering guidance expands KYB obligations for businesses receiving international payments.",
    content: "FINTRAC's updated AML/ATF guidelines, effective Q1 2026, expand Know Your Business (KYB) obligations for Canadian companies receiving payments from foreign counterparties in high-risk jurisdictions. The changes affect importers, distributors, and any business with trade relationships in identified risk regions. VerifyBusiness can support compliance with a tailored KYB verification package that meets FINTRAC's enhanced due diligence requirements.",
  },
  {
    slug: "how-to-spot-document-fraud",
    category: "Insights",
    date: "March 2026",
    title: "5 Red Flags in International Business Documents",
    excerpt: "From registration certificates to bank guarantee letters — here's what to check before you trust a document.",
    content: "Document fraud is the engine behind most international business scams. Our analysts have reviewed hundreds of cases and identified five recurring red flags that appear in fraudulent business documents: inconsistent font usage, mismatched registration numbers, templated signatures, implausible dates, and inconsistencies between the document and the company's claimed operating history. This guide walks through each flag with real examples.",
  },
  {
    slug: "verifybusiness-partnership-west-africa",
    category: "VerifyBusiness News",
    date: "February 2026",
    title: "VerifyBusiness Formalizes West Africa Field Network",
    excerpt: "New partnerships with certified investigators in 6 West African countries strengthen our on-the-ground capacity.",
    content: "VerifyBusiness has formalized partnerships with certified field investigators in Senegal, Côte d'Ivoire, Cameroon, Ghana, Nigeria, and Burkina Faso, significantly strengthening our ability to conduct physical premises verification, director interviews, and reputation checks across West Africa. Our field partners are vetted investigators with legal or compliance backgrounds and are bound by our confidentiality standards.",
  },
];
