"use client";

import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    label: "International Business Verification",
    title: "Verify Before You Sign. Anywhere.",
    subtitle: "VerifyBusiness.com delivers certified on-the-ground verification of business partners across Africa, Europe, and Asia — giving Canadian and international companies the confidence to trade without risk.",
    cta1: { label: "Request a Verification", href: "/contact#request-form" },
    cta2: { label: "Our Services", href: "/services" },
    bg: "linear-gradient(135deg, #1B2A4A 0%, #243559 50%, #1a3060 100%)",
  },
  {
    id: 2,
    label: "Trusted Across 3 Continents",
    title: "Trusted by Businesses Across 3 Continents",
    subtitle: "A network of certified field verifiers in 20+ countries across West Africa, Central Africa, East Africa, Europe, and Asia. Local expertise, global reach.",
    cta1: { label: "Our Global Network", href: "/about/our-team" },
    cta2: { label: "Industries We Serve", href: "/industries" },
    bg: "linear-gradient(135deg, #1a3060 0%, #1B2A4A 60%, #162038 100%)",
  },
  {
    id: 3,
    label: "For African Businesses",
    title: "Verify Your International Partners Before You Commit",
    subtitle: "African businesses sourcing from Europe, Asia, or North America deserve the same protection. Our verification reports give you the facts to negotiate from a position of knowledge.",
    cta1: { label: "Start a Verification", href: "/contact#request-form" },
    cta2: { label: "Learn How It Works", href: "/#how-it-works" },
    bg: "linear-gradient(135deg, #162038 0%, #1B2A4A 40%, #243559 100%)",
  },
];

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [current, setCurrent] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrent(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    const interval = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section style={{ position: "relative", height: "calc(100vh - 110px)", minHeight: 560 }}>
      <div className="embla" style={{ height: "100%" }} ref={emblaRef}>
        <div className="embla__container" style={{ height: "100%" }}>
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="embla__slide"
              style={{ background: slide.bg, display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}
            >
              {/* Decorative elements */}
              <div style={{ position: "absolute", top: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: "rgba(200,169,93,0.05)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: "5%", left: "2%", width: 200, height: 200, borderRadius: "50%", background: "rgba(200,169,93,0.04)", pointerEvents: "none" }} />

              <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", width: "100%" }}>
                <div style={{ maxWidth: 680 }}>
                  <span style={{ display: "inline-block", background: "rgba(200,169,93,0.2)", color: "var(--gold)", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", padding: "6px 14px", marginBottom: "1.5rem" }}>
                    {slide.label}
                  </span>
                  <h1
                    style={{
                      fontFamily: "var(--font-playfair), serif",
                      fontSize: "clamp(2rem, 5vw, 3.75rem)",
                      fontWeight: 700,
                      color: "var(--white)",
                      lineHeight: 1.15,
                      marginBottom: "1.5rem",
                    }}
                  >
                    {slide.title}
                  </h1>
                  <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: 560 }}>
                    {slide.subtitle}
                  </p>
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <Link href={slide.cta1.href} className="btn-primary">{slide.cta1.label} →</Link>
                    <Link href={slide.cta2.href} className="btn-outline-white">{slide.cta2.label}</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      {emblaApi && (
        <>
          <button
            onClick={() => emblaApi.scrollPrev()}
            style={{ position: "absolute", left: "1.5rem", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 2, transition: "background 0.2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--gold)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => emblaApi.scrollNext()}
            style={{ position: "absolute", right: "1.5rem", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 2, transition: "background 0.2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--gold)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; }}
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* Dots + counter */}
      <div style={{ position: "absolute", bottom: "2rem", left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem" }}>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                background: i === current ? "var(--gold)" : "rgba(255,255,255,0.4)",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
                transition: "all 0.3s",
                padding: 0,
              }}
            />
          ))}
        </div>
        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", fontWeight: 500 }}>
          0{current + 1} / 0{slides.length}
        </span>
      </div>
    </section>
  );
}
