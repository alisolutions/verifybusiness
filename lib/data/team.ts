export interface TeamMember {
  id: string;
  name: string;
  title: string;
  location: string;
  flag: string;
  bio: string;
  initials: string;
  linkedin?: string;
}

export const team: TeamMember[] = [
  {
    id: "geraude-k",
    name: "Geraude K.",
    title: "Founder & CEO",
    location: "Rouyn-Noranda, Canada",
    flag: "🇨🇦",
    initials: "GK",
    bio: "Geraude founded VerifyBusiness.com after years of working in international trade and witnessing firsthand the damage caused by unverified business relationships. With deep roots in both the African diaspora community and the Canadian business ecosystem, she built VerifyBusiness to bridge the trust gap that stifles cross-border commerce. She holds expertise in business intelligence, risk management, and international trade compliance.",
    linkedin: "#",
  },
  {
    id: "amadou-ndiaye",
    name: "Amadou N'Diaye",
    title: "Head of Verification, West Africa",
    location: "Dakar, Senegal",
    flag: "🇸🇳",
    initials: "AN",
    bio: "Amadou leads our West Africa verification operations from Dakar, covering Senegal, Côte d'Ivoire, Mali, Togo, Benin, and Guinea. With a background in corporate law and investigative journalism, he brings a unique combination of legal rigour and investigative instinct to every case. He manages a network of certified field verifiers across the UEMOA zone.",
    linkedin: "#",
  },
  {
    id: "sylvie-mboua",
    name: "Sylvie Mboua Nkembe",
    title: "Head of Verification, Central Africa",
    location: "Douala, Cameroon",
    flag: "🇨🇲",
    initials: "SM",
    bio: "Sylvie oversees verification operations across Central Africa from our Douala base, covering Cameroon, Gabon, the Republic of Congo, and the DRC. A former auditor with Big Four experience in Francophone Africa, she brings financial analysis expertise and deep familiarity with regional business registries and regulatory environments.",
    linkedin: "#",
  },
  {
    id: "james-ochieng",
    name: "James Ochieng Otieno",
    title: "Head of Verification, East & Southern Africa",
    location: "Nairobi, Kenya",
    flag: "🇰🇪",
    initials: "JO",
    bio: "James manages our East and Southern Africa operations from Nairobi, with coverage extending to Tanzania, Uganda, Rwanda, South Africa, and Mozambique. He has a background in forensic accounting and compliance consulting, having worked with international NGOs and private sector clients across the region for over a decade.",
    linkedin: "#",
  },
  {
    id: "claire-dumont",
    name: "Claire Dumont-Lessard",
    title: "Senior Analyst, European Verification",
    location: "Brussels, Belgium",
    flag: "🇧🇪",
    initials: "CD",
    bio: "Claire leads our European verification desk from Brussels, handling cross-border due diligence for clients engaging with European companies and verifying European-based partners of African businesses. With expertise in EU compliance frameworks, corporate registry research, and sanctions screening, she ensures our European coverage meets the highest regulatory standards.",
    linkedin: "#",
  },
  {
    id: "rajesh-krishnamurthy",
    name: "Rajesh Krishnamurthy",
    title: "Senior Analyst, Asia Verification",
    location: "Mumbai, India",
    flag: "🇮🇳",
    initials: "RK",
    bio: "Rajesh heads our Asia verification operations from Mumbai, covering India, the UAE, and select Southeast Asian markets. A former trade finance analyst with extensive experience in cross-border transactions between Asia and Africa, he specializes in supply chain verification and document authentication for goods moving along Africa–Asia trade corridors.",
    linkedin: "#",
  },
];
