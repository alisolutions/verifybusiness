import Link from "next/link";
import SectionTitle from "@/components/shared/SectionTitle";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { news } from "@/lib/data/news";

export default function NewsSection() {
  const featured = news.slice(0, 3);
  return (
    <section style={{ background: "var(--off-white)", padding: "5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "3rem" }}>
          <ScrollReveal>
            <SectionTitle label="Latest" title="News & Insights" />
          </ScrollReveal>
          <Link href="/news" style={{ color: "var(--gold)", fontWeight: 600, fontSize: "0.875rem", textDecoration: "none" }}>
            View All Articles →
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2rem" }}>
          {featured.map((article, i) => (
            <ScrollReveal key={article.slug} delay={i * 0.1}>
              <div className="card-hover" style={{ borderRadius: 2, overflow: "hidden" }}>
                {/* Image placeholder */}
                <div style={{ height: 200, background: "linear-gradient(135deg, var(--navy) 0%, #243559 60%, #1a3060 100%)", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(45deg, transparent 40%, rgba(200,169,93,0.15))" }} />
                  <span style={{ position: "absolute", top: "1rem", left: "1rem", background: "var(--gold)", color: "var(--navy)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 10px" }}>
                    {article.category}
                  </span>
                </div>
                <div style={{ padding: "1.75rem" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "0.75rem" }}>{article.date}</div>
                  <h3 style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontWeight: 600, color: "var(--navy)", fontSize: "1.05rem", lineHeight: 1.4, marginBottom: "0.75rem" }}>
                    {article.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, margin: "0 0 1.25rem" }}>{article.excerpt}</p>
                  <Link href={`/news#${article.slug}`} style={{ color: "var(--gold)", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none" }}>
                    Read More →
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
