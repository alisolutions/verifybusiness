"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Target, Flag, Heart, BookOpen, Users, Briefcase,
  FileSearch, ClipboardCheck, ShieldCheck, FileText,
  Leaf, Bell, GraduationCap, TrendingUp,
  Container, Mountain, Wheat, Landmark, Building, Zap, Cpu,
} from "lucide-react";
import { navigation } from "@/lib/data/navigation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  Target, Flag, Heart, BookOpen, Users, Briefcase,
  FileSearch, ClipboardCheck, ShieldCheck, FileText,
  Leaf, Bell, GraduationCap, TrendingUp,
  Container, Mountain, Wheat, Landmark, Building, Zap, Cpu,
};

interface MegaMenuProps {
  type: "about" | "services" | "industries";
}

function MenuItem({ item }: { item: { label: string; href: string; icon: string; desc: string } }) {
  const Icon = iconMap[item.icon] ?? Target;
  return (
    <Link
      href={item.href}
      className="flex items-start gap-3 p-3 rounded group"
      style={{ textDecoration: "none" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--off-white)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
    >
      <div
        className="flex-shrink-0 flex items-center justify-center rounded"
        style={{ width: 36, height: 36, background: "rgba(200,169,93,0.12)" }}
      >
        <Icon size={16} style={{ color: "var(--gold)" }} />
      </div>
      <div>
        <div style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem", lineHeight: 1.3 }}>{item.label}</div>
        <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 2, lineHeight: 1.4 }}>{item.desc}</div>
      </div>
    </Link>
  );
}

export default function MegaMenu({ type }: MegaMenuProps) {
  const items =
    type === "about"
      ? navigation.aboutMenu
      : type === "services"
      ? navigation.servicesMenu
      : navigation.industriesMenu;

  const isGrid = type !== "about";

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      style={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        background: "var(--white)",
        boxShadow: "0 8px 40px rgba(27,42,74,0.15)",
        zIndex: 100,
        borderTop: "3px solid var(--gold)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem" }}>
        {isGrid ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem" }}>
            {items.map((item) => (
              <MenuItem key={item.href} item={item} />
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
            {items.map((item) => (
              <MenuItem key={item.href} item={item} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
