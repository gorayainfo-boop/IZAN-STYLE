"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
export function FaqList({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(0);
  return <div>{items.map(([q, a], i) => (
    <div className="faq-item" key={q}>
      <button onClick={() => setOpen(open === i ? -1 : i)}>{q}<span>{open === i ? "−" : "+"}</span></button>
      <AnimatePresence initial={false}>{open === i && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
          <p className="faq-body">{a}</p></motion.div>)}</AnimatePresence>
    </div>))}</div>;
}
