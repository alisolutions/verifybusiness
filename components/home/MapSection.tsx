import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { MapPin, Mail } from "lucide-react";

const offices = [
  {
    label: "Headquarters",
    location: "Rouyn-Noranda, QC, Canada",
    flag: "🇨🇦",
    email: "info@verifybusiness.com",
  },
  {
    label: "Africa Operations",
    location: "Dakar, Senegal · Douala, Cameroon · Nairobi, Kenya",
    flag: "🌍",
    email: "africa@verifybusiness.com",
  },
  {
    label: "Europe & Asia",
    location: "Brussels, Belgium · Mumbai, India",
    flag: "🌐",
    email: "international@verifybusiness.com",
  },
];

export default function MapSection() {
  return (
    <section style={{ background: "var(--white)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <ScrollReveal>
          <SectionTitle label="Our Network" title="Find Our Offices" center />
        </ScrollReveal>

        {/* Map */}
        <div style={{ marginTop: "3rem", borderRadius: 4, overflow: "hidden", height: 400, background: "var(--grey-light)", position: "relative" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d89847.07!2d-79.0!3d48.26!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4d2a8f9f07b3e3e3%3A0x1234567890abcdef!2sRouyn-Noranda%2C+QC%2C+Canada!5e0!3m2!1sen!2sca!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="VerifyBusiness Office Locations"
          />
        </div>

        {/* Office cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
          {offices.map((office, i) => (
            <ScrollReveal key={office.label} delay={i * 0.1}>
              <div style={{ background: "var(--navy)", padding: "2rem", borderRadius: 2 }}>
                <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>{office.flag}</div>
                <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--gold)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.75rem" }}>
                  {office.label}
                </h3>
                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  <MapPin size={14} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", lineHeight: 1.5 }}>{office.location}</span>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <Mail size={14} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8rem" }}>{office.email}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
