import Link from "next/link";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";

const positions = [
  {
    title: "Field Verifier — West Africa",
    location: "Senegal, Côte d'Ivoire, Mali, Togo, Benin",
    type: "Contract",
    desc: "Conduct physical premises verification, director interviews, and reference checks for businesses in the UEMOA zone. Must be based in the region with legal/business background.",
  },
  {
    title: "Field Verifier — Central Africa",
    location: "Cameroon, Gabon, Congo",
    type: "Contract",
    desc: "On-the-ground verification services across Central Africa. Francophone proficiency required. Background in law, accounting, or corporate investigations preferred.",
  },
  {
    title: "Field Verifier — East Africa",
    location: "Kenya, Tanzania, Uganda",
    type: "Contract",
    desc: "Physical business verification and field investigation across East Africa. English and Swahili required. Background in compliance or investigative journalism an asset.",
  },
  {
    title: "Field Verifier — Southern Africa",
    location: "South Africa, Mozambique",
    type: "Contract",
    desc: "Corporate verification and due diligence support across Southern Africa. Strong understanding of SADC business registry systems required.",
  },
  {
    title: "Compliance Analyst",
    location: "Remote (Canada or Europe)",
    type: "Full-time",
    desc: "Support our compliance screening desk — sanctions, PEP, and adverse media. Minimum 2 years AML/KYC experience. Fluency in French and English required.",
  },
  {
    title: "Business Development Manager",
    location: "Paris or Brussels",
    type: "Full-time",
    desc: "Drive business growth in the European market, targeting importers, legal firms, and trade finance providers. 3+ years B2B sales experience in financial services or trade.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / <Link href="/about" style={{ color: "var(--gold)", textDecoration: "none" }}>About</Link> / Careers
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1rem" }}>Join Our Network</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            We are building a global network of certified field verifiers and compliance professionals. If you have local knowledge and professional integrity, we want to hear from you.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <ScrollReveal>
            <SectionTitle label="Open Positions" title="Current Opportunities" center />
          </ScrollReveal>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "3rem" }}>
            {positions.map((pos, i) => (
              <ScrollReveal key={pos.title} delay={i * 0.07}>
                <div style={{ background: "var(--white)", border: "1px solid var(--border)", padding: "2rem", borderRadius: 2, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1.5rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap", marginBottom: "0.5rem" }}>
                      <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 700, color: "var(--navy)", fontSize: "1.1rem", margin: 0 }}>{pos.title}</h3>
                      <span style={{ background: pos.type === "Full-time" ? "var(--navy)" : "rgba(200,169,93,0.15)", color: pos.type === "Full-time" ? "var(--white)" : "var(--gold)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.08em", padding: "3px 10px", textTransform: "uppercase" }}>
                        {pos.type}
                      </span>
                    </div>
                    <p style={{ color: "var(--gold)", fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.75rem" }}>{pos.location}</p>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>{pos.desc}</p>
                  </div>
                  <Link href="/contact" className="btn-primary" style={{ flexShrink: 0 }}>Apply Now →</Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
