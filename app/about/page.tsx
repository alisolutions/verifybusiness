"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import CTABanner from "@/components/home/CTABanner";

const tabs = [
  {
    id: "approach",
    label: "Our Approach",
    content: {
      title: "A Hybrid Verification Methodology",
      body: [
        "VerifyBusiness.com was built on a simple conviction: that digital data alone is not enough to verify a business partner. Registry entries can be faked. Websites can be cloned. Documents can be forged. The only way to truly verify a company is to combine digital intelligence with certified human investigation on the ground.",
        "Our hybrid methodology works in two layers. The first layer is digital: we access official corporate registries, commercial databases, sanctions lists, adverse media archives, and court records to build an initial profile of the entity. This layer is fast, systematic, and comprehensive — but it tells us only what has been recorded.",
        "The second layer is human: we deploy certified field verifiers in the target country to physically confirm the company's premises, speak with local references, observe operational activity, and verify the identity of key personnel. This is the layer that catches what databases miss — the empty warehouse, the borrowed address, the non-existent director.",
        "The result is a structured, confidential report that combines both layers into a single risk assessment with a Low, Moderate, or High risk rating and a clear recommendation. Every report is reviewed by a senior analyst before delivery.",
      ],
    },
  },
  {
    id: "mission",
    label: "Our Mission",
    content: {
      title: "Why VerifyBusiness Exists",
      body: [
        "International business fraud is not a peripheral risk — it is a routine hazard for any company operating across borders, particularly between Africa, Europe, and North America. Fictitious suppliers, forged documents, advance payment scams, and shell company fraud cost importers, exporters, and investors billions of dollars every year.",
        "VerifyBusiness.com exists to close the trust gap that enables this fraud. We believe that every business — regardless of size or geographic reach — deserves access to reliable, verified information about the companies they deal with. Trust should not be a luxury reserved for large corporations with internal due diligence teams.",
        "Our mission is to make professional business verification accessible, fast, and affordable for Canadian and international businesses operating in markets where information asymmetry is highest — particularly across Africa, where the gap between public data and ground reality is largest.",
        "We are not a database. We are not a registry aggregator. We are a verification service — and verification requires human judgment, local knowledge, and certified investigation.",
      ],
    },
  },
  {
    id: "values",
    label: "Our Values",
    content: {
      title: "The Principles We Uphold",
      body: [
        "Integrity above all. We never compromise the accuracy of our reports for speed or convenience. If the investigation is inconclusive, we say so. If the evidence points against a client's preferred outcome, we report it. Our value is only as good as the honesty of our findings.",
        "Confidentiality as a foundation. The company being verified is never informed of an inquiry unless the client explicitly authorizes it. Our field investigators operate with discretion, and our systems are designed to protect client identity at every stage of the process.",
        "Local expertise, not tourist knowledge. Our verifiers are based in the countries they cover. They speak the local languages, understand the business culture, and know how registries, courts, and commercial references actually work in practice — not just in theory.",
        "Accessibility and fairness. We price our services to be accessible to SMEs and startups, not just multinationals. An independent importer in Senegal sourcing goods from India deserves the same quality of verification as a listed company with an internal compliance team.",
      ],
    },
  },
  {
    id: "history",
    label: "Our History",
    content: {
      title: "Born from Experience",
      body: [
        "VerifyBusiness.com was founded in Rouyn-Noranda, Quebec, by Geraude K., an entrepreneur with roots in the African diaspora community and deep experience in international trade and business development.",
        "The idea emerged from a painful pattern observed over years of working with Canadian and African businesses: companies losing money — sometimes catastrophically — to partners they had never verified. The losses were not from lack of caution but from lack of access to reliable verification tools. The existing solutions were either too expensive, too slow, too narrow in geographic coverage, or too superficial to catch sophisticated fraud.",
        "VerifyBusiness was designed from the ground up to solve this specific problem: a professional, affordable, globally accessible verification service that combines digital intelligence with on-the-ground human investigation, built for the realities of Africa–Canada–Europe–Asia trade corridors.",
        "Launched in 2026, VerifyBusiness now covers 20+ countries with a network of certified field verifiers, and serves clients ranging from individual importers to mid-sized enterprises, trade finance providers, and government-backed trade agencies.",
      ],
    },
  },
];

export default function AboutPage() {
  const [active, setActive] = useState("approach");
  const activeTab = tabs.find((t) => t.id === active)!;

  return (
    <>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / About Us
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1rem" }}>
            About VerifyBusiness
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            A Canadian platform built to close the trust gap in international business — through certified human investigation and digital intelligence.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section style={{ background: "var(--white)", paddingTop: "3rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "flex", borderBottom: "1px solid var(--border)", gap: 0, overflowX: "auto" }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                style={{
                  padding: "1rem 1.75rem",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  color: active === tab.id ? "var(--navy)" : "var(--text-muted)",
                  borderBottom: active === tab.id ? "3px solid var(--gold)" : "3px solid transparent",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab content */}
      <section style={{ background: "var(--white)", padding: "4rem 1.5rem 6rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
                <div>
                  <span className="section-label">{activeTab.label}</span>
                  <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)", fontWeight: 600, color: "var(--navy)", lineHeight: 1.25, marginBottom: "2rem" }}>
                    {activeTab.content.title}
                  </h2>
                  <div className="gold-bar" style={{ marginBottom: "2rem" }} />
                  {activeTab.content.body.map((para, i) => (
                    <p key={i} style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.25rem", fontSize: "1rem" }}>
                      {para}
                    </p>
                  ))}
                </div>
                {/* Decorative side panel */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ background: "var(--navy)", padding: "2.5rem", borderRadius: 2 }}>
                    <div className="section-label" style={{ marginBottom: "1rem" }}>Our Numbers</div>
                    {[["20+", "Countries Covered"], ["500+", "Verifications Completed"], ["6", "Expert Analysts"], ["2026", "Founded"]].map(([n, l]) => (
                      <div key={l} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "0.75rem 0" }}>
                        <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--gold)" }}>{n}</span>
                        <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", alignSelf: "center" }}>{l}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: "var(--off-white)", padding: "2rem", borderRadius: 2 }}>
                    <p style={{ color: "var(--navy)", fontWeight: 600, marginBottom: "1rem", fontSize: "1rem" }}>Explore More</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <Link href="/about/our-team" style={{ color: "var(--gold)", textDecoration: "none", fontSize: "0.9rem" }}>Meet our team →</Link>
                      <Link href="/about/careers" style={{ color: "var(--gold)", textDecoration: "none", fontSize: "0.9rem" }}>Join our network →</Link>
                      <Link href="/services" style={{ color: "var(--gold)", textDecoration: "none", fontSize: "0.9rem" }}>View our services →</Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
