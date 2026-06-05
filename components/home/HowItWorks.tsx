"use client";

import { FileEdit, Search, FileCheck, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";

const steps = [
  {
    number: "01",
    Icon: FileEdit,
    title: "Submit Your Request",
    desc: "Fill out our secure form with the company details — legal name, country, and the type of verification you need.",
  },
  {
    number: "02",
    Icon: Search,
    title: "We Investigate",
    desc: "Digital verification combined with on-the-ground field investigation by our certified verifiers in the target country.",
  },
  {
    number: "03",
    Icon: FileCheck,
    title: "Receive Your Report",
    desc: "A structured, confidential report with risk rating (Low/Moderate/High) and a clear recommendation.",
  },
  {
    number: "04",
    Icon: CheckCircle,
    title: "Decide with Confidence",
    desc: "Sign, negotiate, or walk away — fully informed. All reports backed by certified field evidence.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: "var(--white)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <ScrollReveal>
          <SectionTitle label="The Process" title="How It Works" subtitle="From request to decision in 72 hours or less for standard verifications." center />
        </ScrollReveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0", marginTop: "4rem", position: "relative" }}>
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.12}>
              <div style={{ padding: "0 1.5rem", textAlign: "center", position: "relative" }}>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div style={{ position: "absolute", top: 30, left: "60%", right: 0, height: 2, background: "var(--border)", zIndex: 0 }} className="hidden lg:block" />
                )}
                {/* Number circle */}
                <div style={{ position: "relative", zIndex: 1, width: 60, height: 60, borderRadius: "50%", background: "var(--navy)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1rem", fontWeight: 700, color: "var(--gold)" }}>{step.number}</span>
                </div>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(200,169,93,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
                  <step.Icon size={20} style={{ color: "var(--gold)" }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.05rem", marginBottom: "0.75rem" }}>{step.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
