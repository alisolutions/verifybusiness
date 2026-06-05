"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { team } from "@/lib/data/team";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";

function TeamCard({ member }: { member: (typeof team)[0] }) {
  const [expanded, setExpanded] = useState(false);
  const shortBio = member.bio.slice(0, 160) + "...";

  return (
    <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 2, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* Avatar */}
      <div style={{ height: 200, background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: "2.5rem", fontWeight: 700, color: "var(--gold)" }}>{member.initials}</span>
        <span style={{ position: "absolute", bottom: "1rem", right: "1rem", fontSize: "1.25rem" }}>{member.flag}</span>
      </div>
      <div style={{ padding: "1.75rem", flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.25rem", marginBottom: "0.25rem" }}>{member.name}</h3>
        <p style={{ color: "var(--gold)", fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>{member.title}</p>
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "1rem" }}>{member.location}</p>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.7, flex: 1, margin: "0 0 1rem" }}>
          {expanded ? member.bio : shortBio}
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button
            onClick={() => setExpanded(!expanded)}
            style={{ background: "transparent", border: "none", color: "var(--gold)", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", padding: 0 }}
          >
            {expanded ? "Show less" : "Show more"}
          </button>
          {member.linkedin && (
            <a href={member.linkedin} style={{ color: "var(--text-muted)", transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}>
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OurTeamPage() {
  return (
    <>
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / <Link href="/about" style={{ color: "var(--gold)", textDecoration: "none" }}>About</Link> / Our Team
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1rem" }}>Our Team</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            Experts on three continents, united by a commitment to delivering verified facts.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <ScrollReveal>
            <SectionTitle label="The People Behind VerifyBusiness" title="Meet Our Analysts" center />
          </ScrollReveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2rem", marginTop: "3rem" }}>
            {team.map((member, i) => (
              <ScrollReveal key={member.id} delay={i * 0.1}>
                <TeamCard member={member} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
