"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface AccordionItemProps {
  question: string;
  answer: string;
  light?: boolean;
}

export default function AccordionItem({ question, answer, light }: AccordionItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${light ? "rgba(255,255,255,0.15)" : "var(--border)"}` }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        style={{ background: "transparent", border: "none", cursor: "pointer" }}
      >
        <span
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontWeight: 600,
            color: light ? "var(--white)" : "var(--navy)",
            fontSize: "1rem",
          }}
        >
          {question}
        </span>
        <span style={{ color: "var(--gold)", flexShrink: 0 }}>
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                paddingBottom: "1.25rem",
                color: light ? "rgba(255,255,255,0.75)" : "var(--text-muted)",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
