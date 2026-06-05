"use client";

import Link from "next/link";
import { FileSearch, ClipboardCheck, ShieldCheck, FileText, Leaf, Bell, GraduationCap, TrendingUp } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";

const iconMap = { FileSearch, ClipboardCheck, ShieldCheck, FileText, Leaf, Bell, GraduationCap, TrendingUp };

import { services } from "@/lib/data/services";

export default function ServicesGrid() {
  return (
    <section id="services" style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <ScrollReveal>
          <SectionTitle label="What We Do" title="Our Services" subtitle="Comprehensive verification and due diligence solutions for businesses operating across borders." center />
        </ScrollReveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
          {services.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? FileSearch;
            return (
              <ScrollReveal key={service.slug} delay={i * 0.07}>
                <div
                  className="card-hover"
                  style={{ padding: "2rem 1.75rem", borderRadius: 2, height: "100%", display: "flex", flexDirection: "column" }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(200,169,93,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                    <Icon size={22} style={{ color: "var(--gold)" }} />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--navy)", fontSize: "1rem", marginBottom: "0.5rem" }}>{service.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, flex: 1, margin: "0 0 1.25rem" }}>{service.tagline}</p>
                  <Link href={`/services/${service.slug}`} style={{ color: "var(--gold)", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                    Learn more →
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href="/services" className="btn-primary">View All Services →</Link>
        </div>
      </div>
    </section>
  );
}
