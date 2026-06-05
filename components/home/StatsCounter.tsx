"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import ScrollReveal from "@/components/shared/ScrollReveal";

const stats = [
  { value: 20, suffix: "+", label: "Countries Covered" },
  { value: 500, suffix: "+", label: "Verifications Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 72, suffix: "h", label: "Average Delivery" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.round(current));
      if (current >= target) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 700, color: "var(--navy)", lineHeight: 1 }}>
      {count}{suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section style={{ background: "var(--gold)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem" }}>
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div style={{ textAlign: "center" }}>
                <Counter target={stat.value} suffix={stat.suffix} />
                <div style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "0.875rem", color: "var(--navy)", marginTop: "0.5rem", fontWeight: 500, opacity: 0.8 }}>
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
