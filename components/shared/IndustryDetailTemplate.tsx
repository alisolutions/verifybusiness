import Link from "next/link";
import { AlertTriangle, CheckCircle, Container, Mountain, Wheat, Landmark, Building, Zap, Cpu, Heart } from "lucide-react";
import type { Industry } from "@/lib/data/industries";
import { industries } from "@/lib/data/industries";
import { services } from "@/lib/data/services";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";

const iconMap = { Container, Mountain, Wheat, Landmark, Building, Zap, Cpu, Heart };

export default function IndustryDetailTemplate({ industry }: { industry: Industry }) {
  const Icon = iconMap[industry.icon as keyof typeof iconMap] ?? Container;
  const related = industries.filter((i) => i.slug !== industry.slug).slice(0, 3);
  const relatedServices = services.filter((s) => industry.services.includes(s.slug));

  return (
    <>
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1.5rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / <Link href="/industries" style={{ color: "var(--gold)", textDecoration: "none" }}>Industries</Link> / {industry.title}
          </div>
          <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(200,169,93,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={26} style={{ color: "var(--gold)" }} />
            </div>
            <div>
              <span className="section-label">Industry</span>
              <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: 700, color: "var(--white)", lineHeight: 1.2 }}>
                {industry.title}
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem" }}>
            <ScrollReveal>
              <div>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.5rem", marginBottom: "1rem" }}>Sector Overview</h2>
                <div className="gold-bar" style={{ marginBottom: "1.5rem" }} />
                <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "2rem" }}>{industry.description}</p>

                <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 700, color: "var(--navy)", fontSize: "1.1rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <AlertTriangle size={18} style={{ color: "var(--gold)" }} /> Key Risks
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {industry.risks.map((risk) => (
                    <li key={risk} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                      <CheckCircle size={16} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 3 }} />
                      <span style={{ color: "var(--text)", fontSize: "0.95rem" }}>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.5rem", marginBottom: "1rem" }}>Recommended Services</h2>
                <div className="gold-bar" style={{ marginBottom: "1.5rem" }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {relatedServices.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} style={{ textDecoration: "none" }}>
                      <div className="card-hover" style={{ padding: "1.25rem 1.5rem", borderRadius: 2 }}>
                        <h4 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--navy)", margin: "0 0 0.25rem" }}>{s.title}</h4>
                        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", margin: 0 }}>{s.tagline}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div style={{ marginTop: "2rem" }}>
                  <Link href="/contact#request-form" className="btn-primary">Request a Verification →</Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--off-white)", padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.5rem", marginBottom: "2rem" }}>Other Industries</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {related.map((ind) => {
              const RelIcon = iconMap[ind.icon as keyof typeof iconMap] ?? Container;
              return (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} style={{ textDecoration: "none" }}>
                  <div className="card-hover" style={{ padding: "1.75rem", borderRadius: 2 }}>
                    <RelIcon size={20} style={{ color: "var(--gold)", marginBottom: "0.75rem" }} />
                    <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--navy)", fontSize: "0.95rem", marginBottom: "0.5rem" }}>{ind.title}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", margin: 0 }}>{ind.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
