import Link from "next/link";
import { CheckCircle, FileSearch, ClipboardCheck, ShieldCheck, FileText, Leaf, Bell, GraduationCap, TrendingUp } from "lucide-react";
import type { Service } from "@/lib/data/services";
import { services } from "@/lib/data/services";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";

const iconMap = { FileSearch, ClipboardCheck, ShieldCheck, FileText, Leaf, Bell, GraduationCap, TrendingUp };

export default function ServiceDetailTemplate({ service }: { service: Service }) {
  const Icon = iconMap[service.icon as keyof typeof iconMap] ?? FileSearch;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1.5rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / <Link href="/services" style={{ color: "var(--gold)", textDecoration: "none" }}>Services</Link> / {service.title}
          </div>
          <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(200,169,93,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={26} style={{ color: "var(--gold)" }} />
            </div>
            <div>
              <span className="section-label" style={{ marginBottom: "0.5rem" }}>Service</span>
              <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: 700, color: "var(--white)", lineHeight: 1.2 }}>
                {service.title}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section style={{ background: "var(--white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "4rem", alignItems: "start" }}>
            <div>
              <ScrollReveal>
                <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "3rem" }}>{service.description}</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.5rem", marginBottom: "1.5rem" }}>What&apos;s Included</h2>
                <div className="gold-bar" style={{ marginBottom: "2rem" }} />
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 3rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {service.deliverables.map((item) => (
                    <li key={item} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                      <CheckCircle size={18} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }} />
                      <span style={{ color: "var(--text)", fontSize: "0.95rem", lineHeight: 1.6 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.5rem", marginBottom: "1rem" }}>Who Is This For?</h2>
                <div className="gold-bar" style={{ marginBottom: "1.5rem" }} />
                <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: "1rem" }}>{service.targetClients}</p>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div style={{ position: "sticky", top: "6rem" }}>
              <div style={{ background: "var(--navy)", padding: "2.5rem", borderRadius: 2 }}>
                <div className="section-label" style={{ marginBottom: "0.75rem" }}>Pricing</div>
                <div style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--gold)", marginBottom: "1.5rem" }}>
                  {service.pricing}
                </div>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "2rem" }}>
                  Final pricing depends on country, complexity, and urgency. Contact us for a precise quote.
                </p>
                <Link href="/contact#request-form" className="btn-primary" style={{ display: "flex", justifyContent: "center" }}>
                  Request This Service →
                </Link>
                <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                  <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", textAlign: "center" }}>
                    All inquiries treated with strict confidentiality
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section style={{ background: "var(--off-white)", padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.5rem", marginBottom: "2rem" }}>Related Services</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {related.map((s) => {
              const RelIcon = iconMap[s.icon as keyof typeof iconMap] ?? FileSearch;
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} style={{ textDecoration: "none" }}>
                  <div className="card-hover" style={{ padding: "1.75rem", borderRadius: 2 }}>
                    <RelIcon size={20} style={{ color: "var(--gold)", marginBottom: "0.75rem" }} />
                    <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--navy)", fontSize: "0.95rem", marginBottom: "0.5rem" }}>{s.title}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", margin: 0 }}>{s.tagline}</p>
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
