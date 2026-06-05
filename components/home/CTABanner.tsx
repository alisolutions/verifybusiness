import Link from "next/link";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function CTABanner() {
  return (
    <section style={{ background: "var(--navy)", padding: "5rem 1.5rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "var(--gold)" }} />
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <ScrollReveal>
          <span className="section-label">Take Action</span>
          <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1.25rem", lineHeight: 1.2 }}>
            Considering an International Partnership?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "2.5rem" }}>
            Verify before you commit. Our team is ready to deliver the facts you need — confidentially and professionally.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact#request-form" className="btn-primary">Request a Verification →</Link>
            <Link href="/services" className="btn-outline-white">View Our Services</Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
