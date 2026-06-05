"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { CheckCircle, MapPin, Mail, Phone, Clock } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";

type ContactForm = {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  message: string;
};

type VerifyForm = {
  companyToVerify: string;
  verifyCountry: string;
  sector: string;
  serviceType: string;
  urgency: string;
  yourName: string;
  yourEmail: string;
};

const serviceOptions = [
  "Business Verification Report",
  "Pre-Transactional Due Diligence",
  "Compliance Screening",
  "Document Authentication",
  "ESG & Ethical Supply Chain",
  "Ongoing Monitoring",
  "Anti-Fraud Training & Advisory",
  "Investor & Investment Verification",
];

function inputStyle(hasError?: boolean) {
  return {
    width: "100%",
    padding: "0.75rem 1rem",
    border: `1px solid ${hasError ? "#e53e3e" : "var(--border)"}`,
    fontFamily: "var(--font-dm-sans), sans-serif",
    fontSize: "0.875rem",
    color: "var(--text)",
    background: "var(--white)",
    outline: "none",
    boxSizing: "border-box" as const,
  };
}

export default function ContactPage() {
  const [contactSent, setContactSent] = useState(false);
  const [verifySent, setVerifySent] = useState(false);

  const {
    register: regContact,
    handleSubmit: handleContact,
    formState: { errors: contactErrors },
  } = useForm<ContactForm>();

  const {
    register: regVerify,
    handleSubmit: handleVerify,
    formState: { errors: verifyErrors },
  } = useForm<VerifyForm>();

  return (
    <>
      <section style={{ background: "linear-gradient(135deg, var(--navy) 0%, #243559 100%)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginBottom: "1rem" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>Home</Link> / Contact
          </div>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--white)", marginBottom: "1rem" }}>Contact Us</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.7 }}>
            Have a question or ready to begin? Our team typically responds within one business day.
          </p>
        </div>
      </section>

      {/* Contact form + info */}
      <section style={{ background: "var(--white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "4rem", alignItems: "start" }}>
            <ScrollReveal>
              <SectionTitle label="Get in Touch" title="Send Us a Message" />
              <div style={{ marginTop: "2.5rem" }}>
                {contactSent ? (
                  <div style={{ background: "var(--navy)", padding: "3rem", textAlign: "center", borderRadius: 2 }}>
                    <CheckCircle size={48} style={{ color: "var(--gold)", marginBottom: "1rem" }} />
                    <h3 style={{ fontFamily: "var(--font-playfair), serif", color: "var(--white)", fontSize: "1.5rem", marginBottom: "0.75rem" }}>Message Received</h3>
                    <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>Thank you for contacting VerifyBusiness. Our team will respond within one business day.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContact(() => setContactSent(true))} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Full Name *</label>
                        <input {...regContact("name", { required: true })} style={inputStyle(!!contactErrors.name)} placeholder="Jane Smith" />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Company</label>
                        <input {...regContact("company")} style={inputStyle()} placeholder="Acme Import Ltd." />
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Email *</label>
                        <input {...regContact("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })} style={inputStyle(!!contactErrors.email)} placeholder="jane@company.com" type="email" />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Phone</label>
                        <input {...regContact("phone")} style={inputStyle()} placeholder="+1 (514) 000-0000" />
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Country</label>
                        <input {...regContact("country")} style={inputStyle()} placeholder="Canada" />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Service Interested In</label>
                        <select {...regContact("service")} style={{ ...inputStyle(), height: 46 }}>
                          <option value="">Select a service...</option>
                          {serviceOptions.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Message *</label>
                      <textarea {...regContact("message", { required: true })} style={{ ...inputStyle(!!contactErrors.message), height: 140, resize: "vertical" }} placeholder="Tell us about your verification needs..." />
                    </div>
                    <div>
                      <button type="submit" className="btn-primary">Send Message →</button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Contact info */}
            <ScrollReveal delay={0.15}>
              <div style={{ background: "var(--navy)", padding: "2.5rem", borderRadius: 2, color: "var(--white)" }}>
                <h3 style={{ fontFamily: "var(--font-playfair), serif", color: "var(--white)", fontSize: "1.25rem", marginBottom: "2rem" }}>Contact Information</h3>
                {[
                  { Icon: MapPin, label: "Headquarters", value: "Rouyn-Noranda, QC\nCanada" },
                  { Icon: Mail, label: "Email", value: "info@verifybusiness.com" },
                  { Icon: Phone, label: "Phone", value: "+1 (XXX) XXX-XXXX" },
                  { Icon: Clock, label: "Hours", value: "Mon–Fri: 9AM–5PM EST" },
                ].map(({ Icon, label, value }) => (
                  <div key={label} style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(200,169,93,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={16} style={{ color: "var(--gold)" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--gold)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</div>
                      <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", lineHeight: 1.6, whiteSpace: "pre-line" }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Request a verification form */}
      <section id="request-form" style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <ScrollReveal>
            <SectionTitle label="Start a Verification" title="Request a Verification" subtitle="Provide the details below and we'll prepare a tailored proposal within one business day." center />
          </ScrollReveal>
          <div style={{ marginTop: "3rem", background: "var(--white)", padding: "3rem", borderRadius: 2, border: "1px solid var(--border)" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "2rem", textAlign: "center" }}>
              🔒 All inquiries are treated with strict confidentiality. The company being verified is never notified.
            </p>
            {verifySent ? (
              <div style={{ background: "var(--navy)", padding: "2.5rem", textAlign: "center", borderRadius: 2 }}>
                <CheckCircle size={40} style={{ color: "var(--gold)", marginBottom: "1rem" }} />
                <h3 style={{ fontFamily: "var(--font-playfair), serif", color: "var(--white)", fontSize: "1.4rem", marginBottom: "0.75rem" }}>Request Received</h3>
                <p style={{ color: "rgba(255,255,255,0.75)" }}>We'll be in touch within one business day with a proposal and next steps.</p>
              </div>
            ) : (
              <form onSubmit={handleVerify(() => setVerifySent(true))} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Company to Verify *</label>
                    <input {...regVerify("companyToVerify", { required: true })} style={inputStyle(!!verifyErrors.companyToVerify)} placeholder="Company legal name" />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Country *</label>
                    <input {...regVerify("verifyCountry", { required: true })} style={inputStyle(!!verifyErrors.verifyCountry)} placeholder="e.g. Senegal" />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Business Sector</label>
                    <input {...regVerify("sector")} style={inputStyle()} placeholder="e.g. Import-Export" />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Service Type *</label>
                    <select {...regVerify("serviceType", { required: true })} style={{ ...inputStyle(!!verifyErrors.serviceType), height: 46 }}>
                      <option value="">Select...</option>
                      {serviceOptions.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Urgency Level</label>
                  <div style={{ display: "flex", gap: "1rem" }}>
                    {["Standard", "Urgent"].map((level) => (
                      <label key={level} style={{ display: "flex", gap: "0.5rem", alignItems: "center", cursor: "pointer", color: "var(--text)", fontSize: "0.875rem" }}>
                        <input type="radio" value={level} {...regVerify("urgency")} /> {level}
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Your Name *</label>
                    <input {...regVerify("yourName", { required: true })} style={inputStyle(!!verifyErrors.yourName)} placeholder="Your full name" />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.4rem" }}>Your Email *</label>
                    <input {...regVerify("yourEmail", { required: true, pattern: /^\S+@\S+\.\S+$/ })} style={inputStyle(!!verifyErrors.yourEmail)} placeholder="your@email.com" type="email" />
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <button type="submit" className="btn-primary">Submit Verification Request →</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
