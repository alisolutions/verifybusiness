"use client";

import { useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import AccordionItem from "@/components/shared/AccordionItem";
import ScrollReveal from "@/components/shared/ScrollReveal";

const faqs = [
  {
    q: "How long does a verification take?",
    a: "Standard Business Verification Reports: 3–7 business days. Compliance Screening: 24–48 hours. Advanced Due Diligence: 10–15 business days. Urgent processing is available for most services.",
  },
  {
    q: "Which countries do you cover?",
    a: "20+ countries across Africa, Europe, and Asia. Priority coverage: Senegal, Côte d'Ivoire, Cameroon, Kenya, South Africa, India, France, Belgium, Canada, and the UAE.",
  },
  {
    q: "Is my inquiry confidential?",
    a: "Yes. The company being verified is never informed of the inquiry unless you explicitly authorize it. All our field investigators are bound by strict confidentiality agreements.",
  },
  {
    q: "What does the report include?",
    a: "Legal existence, director identity, physical address verification, red flags, and a Low/Moderate/High risk rating with a clear recommendation on whether to proceed.",
  },
  {
    q: "How is VerifyBusiness different from online registry searches?",
    a: "We combine digital intelligence with certified human field investigation — giving you verified facts, not just public data. Our field verifiers physically confirm premises, interview references, and assess operational reality.",
  },
];

const testimonials = [
  {
    quote: "VerifyBusiness saved us from a $120,000 loss on a fictitious supplier in West Africa. The report identified the company had no physical premises and the director's identity was fraudulent.",
    author: "Procurement Director",
    company: "Montreal-based SME",
  },
  {
    quote: "We verified an investor's credentials before signing. The report flagged inconsistencies that turned out to be decisive — the investment offer was a sophisticated fraud.",
    author: "Founder",
    company: "Dakar-based tech startup",
  },
  {
    quote: "Fast, thorough, and genuinely confidential. This is the tool the market was missing for Africa–Canada trade. We now require verification reports for all new supplier relationships.",
    author: "Compliance Officer",
    company: "European import firm",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const autoplay = useCallback(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  useEffect(() => {
    const cleanup = autoplay();
    return cleanup;
  }, [autoplay]);

  return (
    <section style={{ background: "var(--navy)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          {/* FAQ */}
          <ScrollReveal>
            <div>
              <SectionTitle label="FAQ" title="Common Questions" light />
              <div style={{ marginTop: "2.5rem" }}>
                {faqs.map((faq) => (
                  <AccordionItem key={faq.q} question={faq.q} answer={faq.a} light />
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Testimonials */}
          <ScrollReveal delay={0.2}>
            <div>
              <SectionTitle label="Client Voices" title="What Our Clients Say" light />
              <div style={{ marginTop: "2.5rem" }}>
                <div className="embla" ref={emblaRef}>
                  <div className="embla__container">
                    {testimonials.map((t, i) => (
                      <div key={i} className="embla__slide">
                        <div style={{ border: "1px solid rgba(200,169,93,0.3)", padding: "2.5rem", borderRadius: 2 }}>
                          <Quote size={32} style={{ color: "var(--gold)", marginBottom: "1.5rem" }} />
                          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.05rem", lineHeight: 1.8, fontStyle: "italic", marginBottom: "2rem" }}>
                            "{t.quote}"
                          </p>
                          <div>
                            <div style={{ fontWeight: 600, color: "var(--white)" }}>{t.author}</div>
                            <div style={{ color: "var(--gold)", fontSize: "0.85rem" }}>{t.company}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.5rem" }}>
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => emblaApi?.scrollTo(i)}
                      style={{ width: 8, height: 8, background: "rgba(200,169,93,0.4)", border: "none", borderRadius: "50%", cursor: "pointer", padding: 0 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
