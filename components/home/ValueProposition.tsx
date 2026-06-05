"use client";

import { Shield, Globe, Lock } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const items = [
  {
    Icon: Shield,
    title: "Verified Partners",
    body: "We verify the legal existence, financial health, and reputation of your business partners, anywhere in the world. Our reports give you facts — not assumptions.",
  },
  {
    Icon: Globe,
    title: "Global Reach, Local Expertise",
    body: "A network of certified field verifiers across 20+ countries in Africa, Europe, and Asia. We combine digital intelligence with human investigation on the ground.",
  },
  {
    Icon: Lock,
    title: "Fraud Prevention",
    body: "Protect your investment against document fraud, shell companies, and fictitious partners. All inquiries are treated with strict confidentiality.",
  },
];

export default function ValueProposition() {
  return (
    <section style={{ background: "var(--white)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
          {items.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.12}>
              <div
                className="card-hover"
                style={{ padding: "2.5rem 2rem", borderRadius: 2, cursor: "default" }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    background: "rgba(200,169,93,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.5rem",
                  }}
                >
                  <item.Icon size={28} style={{ color: "var(--gold)" }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.2rem", marginBottom: "0.75rem" }}>
                  {item.title}
                </h3>
                <p style={{ color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>{item.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
