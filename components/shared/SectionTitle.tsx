"use client";

interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionTitle({ label, title, subtitle, light, center }: SectionTitleProps) {
  return (
    <div className={center ? "text-center" : ""}>
      {label && <span className="section-label">{label}</span>}
      <h2
        style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
          fontWeight: 600,
          color: light ? "var(--white)" : "var(--navy)",
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        {title}
      </h2>
      <div className="gold-bar" style={center ? { margin: "1rem auto 0" } : {}} />
      {subtitle && (
        <p
          style={{
            marginTop: "1.25rem",
            color: light ? "rgba(255,255,255,0.8)" : "var(--text-muted)",
            maxWidth: "600px",
            lineHeight: 1.7,
          }}
          className={center ? "mx-auto" : ""}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
