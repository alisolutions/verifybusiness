"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import MegaMenu from "./MegaMenu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", mega: "about" as const },
  { label: "Services", href: "/services", mega: "services" as const },
  { label: "Industries", href: "/industries", mega: "industries" as const },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [lang, setLang] = useState("EN");
  const headerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (mega: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenMega(mega);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenMega(null), 150);
  };

  return (
    <>
      {/* Language bar */}
      <div style={{ background: "var(--navy)", padding: "6px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
          {["FR", "EN", "ES"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                background: "transparent",
                border: "none",
                color: l === lang ? "var(--gold)" : "rgba(255,255,255,0.6)",
                fontSize: "0.75rem",
                fontWeight: 500,
                cursor: "pointer",
                letterSpacing: "0.05em",
                padding: "0 4px",
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Main header */}
      <header
        ref={headerRef}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--white)",
          boxShadow: scrolled ? "0 2px 20px rgba(27,42,74,0.1)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: "var(--navy)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 4,
              }}
            >
              <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1rem", fontFamily: "var(--font-playfair), serif" }}>VB</span>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-playfair), serif", fontWeight: 700, color: "var(--navy)", fontSize: "1.1rem", lineHeight: 1 }}>
                VerifyBusiness
              </div>
              <div style={{ fontSize: "0.6rem", color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                .com
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" onMouseLeave={handleMouseLeave}>
            {navLinks.map((link) => (
              <div
                key={link.href}
                onMouseEnter={() => link.mega ? handleMouseEnter(link.mega) : setOpenMega(null)}
                style={{ position: "relative" }}
              >
                <Link
                  href={link.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.25rem",
                    padding: "0.5rem 0.75rem",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    color: "var(--navy)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--navy)"; }}
                >
                  {link.label}
                  {link.mega && <ChevronDown size={14} />}
                </Link>
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <Link href="/contact#request-form" className="btn-primary" style={{ fontSize: "0.8rem" }}>
              Request a Verification →
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--navy)" }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mega menu */}
        <div style={{ position: "relative" }} onMouseEnter={() => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }} onMouseLeave={handleMouseLeave}>
          <AnimatePresence>
            {openMega && (
              <MegaMenu type={openMega as "about" | "services" | "industries"} />
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "80vw",
              maxWidth: 360,
              background: "var(--white)",
              zIndex: 200,
              boxShadow: "-4px 0 30px rgba(0,0,0,0.15)",
              overflowY: "auto",
              padding: "1.5rem",
            }}
          >
            <div className="flex justify-end mb-6">
              <button onClick={() => setMobileOpen(false)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--navy)" }}>
                <X size={24} />
              </button>
            </div>
            {navLinks.map((link) => (
              <div key={link.href} style={{ borderBottom: "1px solid var(--border)" }}>
                <div className="flex items-center justify-between">
                  <Link
                    href={link.href}
                    onClick={() => !link.mega && setMobileOpen(false)}
                    style={{ padding: "1rem 0", display: "block", fontWeight: 600, color: "var(--navy)", textDecoration: "none" }}
                  >
                    {link.label}
                  </Link>
                  {link.mega && (
                    <button
                      onClick={() => setMobileExpanded(mobileExpanded === link.mega ? null : link.mega!)}
                      style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--gold)" }}
                    >
                      <ChevronDown size={18} style={{ transform: mobileExpanded === link.mega ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                    </button>
                  )}
                </div>
                <AnimatePresence>
                  {link.mega && mobileExpanded === link.mega && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} style={{ overflow: "hidden" }}>
                      <div style={{ paddingBottom: "1rem", paddingLeft: "1rem" }}>
                        <Link href={`/${link.mega === "about" ? "about" : link.mega}`} onClick={() => setMobileOpen(false)} style={{ display: "block", padding: "0.5rem 0", color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>
                          View All →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <div style={{ marginTop: "2rem" }}>
              <Link href="/contact#request-form" className="btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => setMobileOpen(false)}>
                Request a Verification →
              </Link>
            </div>
            <div className="flex gap-4 justify-center mt-6">
              {["FR", "EN", "ES"].map((l) => (
                <button key={l} onClick={() => setLang(l)} style={{ background: "transparent", border: "none", color: l === lang ? "var(--gold)" : "var(--text-muted)", fontWeight: 500, cursor: "pointer" }}>
                  {l}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 199 }} />
      )}
    </>
  );
}
