"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useMounted } from "@/lib/useMounted";

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];

  if (!mounted || reduced) return children;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.45, ease }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
