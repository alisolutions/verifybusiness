"use client";

import { useState } from "react";
import Link from "next/link";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { news } from "@/lib/data/news";

const categories = ["All", "VerifyBusiness News", "Regulation Updates", "Events", "Fraud Alerts", "Insights"];

export default function NewsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? news : news.filter((a) => a.category === active);

  return (
    <>
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / News
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1rem" }}>
            News & Insights
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            Industry updates, fraud alerts, regulatory changes, and insights from the VerifyBusiness team.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Category tabs */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "3rem" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: "0.5rem 1.25rem",
                  border: `1px solid ${active === cat ? "var(--gold)" : "var(--border)"}`,
                  background: active === cat ? "var(--gold)" : "var(--white)",
                  color: active === cat ? "var(--navy)" : "var(--text-muted)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontWeight: 500,
                  fontSize: "0.8rem",
                  cursor: "pointer",
                  borderRadius: 2,
                  transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
            {filtered.map((article, i) => (
              <ScrollReveal key={article.slug} delay={i * 0.07}>
                <div id={article.slug} className="card-hover" style={{ borderRadius: 2, overflow: "hidden", background: "var(--white)" }}>
                  <div style={{ height: 220, background: "linear-gradient(135deg, var(--navy) 0%, #243559 60%, #1a3060 100%)", position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(45deg, transparent 40%, rgba(200,169,93,0.12))" }} />
                    <span style={{ position: "absolute", top: "1rem", left: "1rem", background: "var(--gold)", color: "var(--navy)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 10px" }}>
                      {article.category}
                    </span>
                  </div>
                  <div style={{ padding: "2rem" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "0.75rem" }}>{article.date}</div>
                    <h3 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.15rem", lineHeight: 1.4, marginBottom: "0.75rem" }}>
                      {article.title}
                    </h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, margin: "0 0 1.5rem" }}>{article.excerpt}</p>
                    <div style={{ height: 1, background: "var(--border)", margin: "0 0 1.25rem" }} />
                    <p style={{ color: "var(--text)", fontSize: "0.875rem", lineHeight: 1.7, margin: "0 0 1.25rem" }}>{article.content}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
              No articles in this category yet.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
