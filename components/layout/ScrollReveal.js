"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMounted } from "@/lib/useMounted";

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  distance = 20,
  duration = 0.7,
  scale = 0.98,
}) {
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];

  if (!mounted || reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
