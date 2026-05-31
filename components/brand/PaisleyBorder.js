"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMounted } from "@/lib/useMounted";

function Paisley({ fill, x }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <path
        d="M12 0 C20 8 22 22 12 30 C2 22 4 8 12 0 Z"
        fill="white"
        stroke="#C5A368"
        strokeWidth="0.5"
      />
      <ellipse cx="12" cy="14" rx="4" ry="6" fill={fill} />
      <circle cx="12" cy="14" r="7" fill="none" stroke="#1a1a1a" strokeWidth="0.5" strokeDasharray="1 2" opacity="0.3" />
    </g>
  );
}

export default function PaisleyBorder({ className = "" }) {
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const paisleys = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div className="bg-gold/90 px-2 py-3">
        <div className="mb-2 flex justify-center gap-1.5">
          {paisleys.map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-white"
              animate={!mounted || reduced ? {} : { opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.08,
              }}
            />
          ))}
        </div>
        <div className="mb-2 flex justify-center gap-0.5 opacity-60">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="h-3 w-px bg-white" />
          ))}
        </div>
        <svg viewBox="0 0 360 32" className="mx-auto h-8 w-full max-w-4xl">
          {paisleys.map((i) => (
            <Paisley
              key={i}
              x={i * 30 + 6}
              fill={i % 2 === 0 ? "#E6007E" : "#A8E6CF"}
            />
          ))}
        </svg>
        <div className="mt-2 flex justify-center gap-0.5 opacity-60">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="h-3 w-px bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}
