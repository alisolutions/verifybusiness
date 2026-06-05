"use client";

import Link from "next/link";
import { Container, Mountain, Wheat, Landmark, Building, Zap, Cpu, Heart } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { industries } from "@/lib/data/industries";

const iconMap = { Container, Mountain, Wheat, Landmark, Building, Zap, Cpu, Heart };

export default function IndustriesGrid() {
  return (
    <section id="industries" style={{ background: "var(--navy)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <ScrollReveal>
          <SectionTitle label="We Serve" title="Industries We Cover" subtitle="Specialized verification expertise across the sectors that matter most in international trade." center light />
        </ScrollReveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
          {industries.map((industry, i) => {
            const Icon = iconMap[industry.icon as keyof typeof iconMap] ?? Container;
            return (
              <ScrollReveal key={industry.slug} delay={i * 0.07}>
                <Link
                  href={`/industries/${industry.slug}`}
                  style={{ textDecoration: "none", display: "block", height: "100%" }}
                >
                  <div
                    style={{
                      padding: "2rem 1.75rem",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 2,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.3s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      Object.assign((e.currentTarget as HTMLElement).style, {
                        borderColor: "var(--gold)",
                        background: "rgba(255,255,255,0.04)",
                      });
                    }}
                    onMouseLeave={(e) => {
                      Object.assign((e.currentTarget as HTMLElement).style, {
                        borderColor: "rgba(255,255,255,0.1)",
                        background: "transparent",
                      });
                    }}
                  >
                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(200,169,93,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                      <Icon size={22} style={{ color: "var(--gold)" }} />
                    </div>
                    <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--white)", fontSize: "1rem", marginBottom: "0.5rem" }}>{industry.title}</h3>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.875rem", lineHeight: 1.6, flex: 1, margin: 0 }}>{industry.tagline}</p>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
