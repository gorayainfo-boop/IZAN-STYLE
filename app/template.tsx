"use client";
import { motion } from "framer-motion";
/** Shopify-style page transition on every route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <motion.div
    initial={{ opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: .5, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
