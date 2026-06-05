export interface Industry {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  risks: string[];
  services: string[];
}

export const industries: Industry[] = [
  {
    slug: "import-export",
    title: "Import-Export & International Trade",
    icon: "Container",
    tagline: "Protect your cross-border trade relationships.",
    description: "International trade involves complex webs of suppliers, buyers, freight forwarders, and intermediaries — often across jurisdictions with limited public registry data. Verify every link in your supply chain before goods and funds move.",
    risks: [
      "Fictitious supplier or buyer fraud",
      "Payment advance scams and non-delivery",
      "Counterfeit or substandard goods",
      "Blacklisted or sanctioned trade counterparties",
      "Document forgery in shipping and customs",
    ],
    services: ["business-verification", "document-authentication", "compliance-screening", "ongoing-monitoring"],
  },
  {
    slug: "mining",
    title: "Mining & Natural Resources",
    icon: "Mountain",
    tagline: "Due diligence for high-stakes resource sector deals.",
    description: "Mining and resource extraction involve large capital commitments, complex licensing regimes, and politically sensitive operating environments. Our verification services help investors and operators navigate the risks specific to the sector.",
    risks: [
      "Fraudulent concession or permit claims",
      "Beneficial ownership opacity",
      "Politically exposed persons in ownership structure",
      "Regulatory non-compliance and licence revocations",
      "ESG and artisanal mining risks",
    ],
    services: ["due-diligence", "compliance-screening", "esg-supply-chain", "investor-verification"],
  },
  {
    slug: "agri-food",
    title: "Agri-Food",
    icon: "Wheat",
    tagline: "Supply chain integrity from farm to shelf.",
    description: "The agri-food sector is exposed to supplier fraud, quality misrepresentation, and growing regulatory scrutiny around labour practices and provenance claims. We verify the companies and supply chains behind your food and agricultural inputs.",
    risks: [
      "Supplier identity and capacity misrepresentation",
      "Product quality and certification fraud",
      "Forced labour and child labour in supply chains",
      "False organic or fair-trade claims",
      "Traceability and provenance gaps",
    ],
    services: ["business-verification", "esg-supply-chain", "document-authentication", "ongoing-monitoring"],
  },
  {
    slug: "financial-services",
    title: "Financial Services & Fintech",
    icon: "Landmark",
    tagline: "AML, KYC, and counterparty risk for regulated entities.",
    description: "Financial institutions face the most stringent compliance requirements of any sector. Our services support KYB (Know Your Business) obligations, sanctions compliance, and enhanced due diligence for high-risk counterparties.",
    risks: [
      "Shell company and nominee structure abuse",
      "Money laundering through trade transactions",
      "Sanctions and PEP exposure",
      "Correspondent banking risk",
      "Regulatory penalties for inadequate KYB",
    ],
    services: ["compliance-screening", "due-diligence", "ongoing-monitoring", "business-verification"],
  },
  {
    slug: "real-estate",
    title: "Real Estate & Construction",
    icon: "Building",
    tagline: "Verify developers, investors, and construction partners.",
    description: "Real estate transactions attract money laundering risk and involve large, often irreversible capital commitments. Construction projects in developing markets face contractor fraud, subcontractor misrepresentation, and permit irregularities.",
    risks: [
      "Money laundering through property transactions",
      "Fictitious developer or contractor entities",
      "Title and permit fraud",
      "Beneficial ownership concealment",
      "Construction subcontractor fraud",
    ],
    services: ["due-diligence", "compliance-screening", "document-authentication", "investor-verification"],
  },
  {
    slug: "energy",
    title: "Energy & Renewable Energy",
    icon: "Zap",
    tagline: "Partner screening for the energy transition.",
    description: "The global energy transition is driving cross-border investment in renewables and infrastructure — creating new opportunities and new fraud vectors. Verify project developers, equipment suppliers, and investment vehicles before committing.",
    risks: [
      "Fraudulent renewable energy project promoters",
      "Equipment supplier misrepresentation",
      "Carbon credit and offset fraud",
      "Regulatory licence and permit fraud",
      "Politically exposed intermediaries",
    ],
    services: ["business-verification", "due-diligence", "esg-supply-chain", "investor-verification"],
  },
  {
    slug: "technology",
    title: "Technology & Telecommunications",
    icon: "Cpu",
    tagline: "Vendor and partner verification for the tech sector.",
    description: "Technology supply chains span the globe, and software vendors, hardware suppliers, and telecoms partners may operate with limited transparency. Verify the entities behind the technology your business depends on.",
    risks: [
      "Counterfeit or substandard hardware",
      "IP theft and technology transfer fraud",
      "Vendor financial instability",
      "Data security and jurisdiction risks",
      "Sanctions exposure in hardware supply chains",
    ],
    services: ["business-verification", "compliance-screening", "due-diligence", "ongoing-monitoring"],
  },
  {
    slug: "health-pharma",
    title: "Health & Pharmaceuticals",
    icon: "Heart",
    tagline: "Compliance and supply chain integrity for health sector entities.",
    description: "Pharmaceutical supply chains are high-risk for counterfeit products, regulatory non-compliance, and integrity failures. We help distributors, procurement bodies, and healthcare organizations verify the companies behind their medical inputs.",
    risks: [
      "Counterfeit pharmaceutical products",
      "Unlicensed distributor and manufacturer fraud",
      "Regulatory certification forgery",
      "Procurement corruption and bid rigging",
      "Cold chain and storage misrepresentation",
    ],
    services: ["business-verification", "document-authentication", "compliance-screening", "esg-supply-chain"],
  },
];
