import Link from "next/link";
import { FileSearch, ClipboardCheck, ShieldCheck, FileText, Leaf, Bell, GraduationCap, TrendingUp } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";
import { services } from "@/lib/data/services";

const iconMap = { FileSearch, ClipboardCheck, ShieldCheck, FileText, Leaf, Bell, GraduationCap, TrendingUp };

export default function ServicesPage() {
  return (
    <>
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / Services
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1rem" }}>Our Services</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            Comprehensive verification solutions for businesses operating across Africa, Europe, and Asia.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <ScrollReveal><SectionTitle label="What We Do" title="Choose Your Service" center /></ScrollReveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem", marginTop: "3rem" }}>
            {services.map((service, i) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] ?? FileSearch;
              return (
                <ScrollReveal key={service.slug} delay={i * 0.07}>
                  <div className="card-hover" style={{ padding: "2.5rem 2rem", borderRadius: 2, height: "100%", display: "flex", flexDirection: "column" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(200,169,93,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem" }}>
                      <Icon size={26} style={{ color: "var(--gold)" }} />
                    </div>
                    <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 700, color: "var(--navy)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>{service.title}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, flex: 1, margin: "0 0 1.5rem" }}>{service.tagline}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: "var(--gold)", fontWeight: 600, fontSize: "0.875rem" }}>{service.pricing}</span>
                      <Link href={`/services/${service.slug}`} style={{ color: "var(--navy)", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none" }}>Learn more →</Link>
                    </div>
                  </div>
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
