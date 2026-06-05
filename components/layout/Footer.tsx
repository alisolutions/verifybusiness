"use client";

import Link from "next/link";
import { Share2, ExternalLink, Play, Mail, Phone, MapPin } from "lucide-react";

const serviceLinks = [
  { label: "Business Verification", href: "/services/business-verification" },
  { label: "Due Diligence", href: "/services/due-diligence" },
  { label: "Compliance Screening", href: "/services/compliance-screening" },
  { label: "Document Authentication", href: "/services/document-authentication" },
  { label: "ESG Verification", href: "/services/esg-supply-chain" },
  { label: "Monitoring", href: "/services/ongoing-monitoring" },
  { label: "Training & Advisory", href: "/services/anti-fraud-training" },
  { label: "Investor Verification", href: "/services/investor-verification" },
];

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/about/our-team" },
  { label: "Careers", href: "/about/careers" },
  { label: "News", href: "/news" },
  { label: "FAQ", href: "/contact#faq" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)", color: "var(--white)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 1.5rem 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "3rem" }}>
          {/* About column */}
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <div style={{ width: 36, height: 36, background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 4 }}>
                  <span style={{ color: "var(--navy)", fontWeight: 700, fontSize: "1rem", fontFamily: "var(--font-playfair), serif" }}>VB</span>
                </div>
                <span style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 700, fontSize: "1.1rem" }}>VerifyBusiness</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                VerifyBusiness.com is a Canadian platform for international business verification. We verify partners before you sign — across Africa, Europe, and Asia.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { Icon: Share2, href: "#", label: "LinkedIn" },
                { Icon: ExternalLink, href: "#", label: "X/Twitter" },
                { Icon: Play, href: "#", label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 36,
                    height: 36,
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.7)",
                    transition: "all 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => { Object.assign((e.currentTarget as HTMLElement).style, { borderColor: "var(--gold)", color: "var(--gold)" }); }}
                  onMouseLeave={(e) => { Object.assign((e.currentTarget as HTMLElement).style, { borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)" }); }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 style={{ color: "var(--white)", fontWeight: 600, fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.25rem" }}>Services</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {serviceLinks.map((l) => (
                <li key={l.href} style={{ marginBottom: "0.6rem" }}>
                  <Link href={l.href} style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)"; }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links column */}
          <div>
            <h4 style={{ color: "var(--white)", fontWeight: 600, fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.25rem" }}>Quick Links</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {quickLinks.map((l) => (
                <li key={l.href} style={{ marginBottom: "0.6rem" }}>
                  <Link href={l.href} style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)"; }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 style={{ color: "var(--white)", fontWeight: 600, fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.25rem" }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { Icon: MapPin, text: "Rouyn-Noranda, QC\nCanada" },
                { Icon: Mail, text: "info@verifybusiness.com" },
                { Icon: Phone, text: "+1 (XXX) XXX-XXXX" },
              ].map(({ Icon, text }) => (
                <div key={text} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                  <Icon size={16} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", lineHeight: 1.5, whiteSpace: "pre-line" }}>{text}</span>
                </div>
              ))}
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>Mon–Fri: 9AM–5PM EST</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid var(--gold)", marginTop: "3rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "1.25rem 1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", margin: 0 }}>
            © 2026 VerifyBusiness.com | Powered by trust.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <Link key={l} href="#" style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", textDecoration: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
