import Link from "next/link";
import { Container, Mountain, Wheat, Landmark, Building, Zap, Cpu, Heart } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";
import { industries } from "@/lib/data/industries";

const iconMap = { Container, Mountain, Wheat, Landmark, Building, Zap, Cpu, Heart };

export default function IndustriesPage() {
  return (
    <>
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / Industries
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1rem" }}>Industries We Serve</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            Sector-specific verification expertise for the industries most exposed to international business risk.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <ScrollReveal><SectionTitle label="We Serve" title="Select Your Industry" center /></ScrollReveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem", marginTop: "3rem" }}>
            {industries.map((industry, i) => {
              const Icon = iconMap[industry.icon as keyof typeof iconMap] ?? Container;
              return (
                <ScrollReveal key={industry.slug} delay={i * 0.07}>
                  <Link href={`/industries/${industry.slug}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                    <div className="card-hover" style={{ padding: "2.5rem 2rem", borderRadius: 2, height: "100%", display: "flex", flexDirection: "column" }}>
                      <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(200,169,93,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem" }}>
                        <Icon size={26} style={{ color: "var(--gold)" }} />
                      </div>
                      <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 700, color: "var(--navy)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>{industry.title}</h3>
                      <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, flex: 1, margin: 0 }}>{industry.tagline}</p>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
