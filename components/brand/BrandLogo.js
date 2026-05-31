"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useMounted } from "@/lib/useMounted";

export default function BrandLogo({ className = "", size = "hero", animate = true }) {
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const dim = size === "hero" ? 280 : size === "nav" ? 48 : 120;

  const draw = mounted && animate && !reduced;

  return (
    <div className={`relative ${className}`} style={{ width: dim, height: dim * 0.85 }}>
      <svg
        viewBox="0 0 200 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-label="USC U4 logo"
      >
        <motion.path
          d="M35 155 L35 45 Q35 20 70 20 L95 20"
          stroke="#E6007E"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          initial={draw ? { pathLength: 0 } : false}
          animate={draw ? { pathLength: 1 } : false}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <motion.path
          d="M95 20 L120 20 Q155 20 155 45 L155 130"
          stroke="#E6007E"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          initial={draw ? { pathLength: 0 } : false}
          animate={draw ? { pathLength: 1 } : false}
          transition={{ duration: 1, delay: 0.3, ease: "easeInOut" }}
        />
        <motion.path
          d="M115 35 C145 25 175 50 175 85 C175 115 155 135 130 140 C120 125 115 105 118 85 C108 70 108 50 115 35 Z"
          fill="#00873E"
          initial={draw ? { opacity: 0, scale: 0.9 } : false}
          animate={draw ? { opacity: 1, scale: 1 } : false}
          transition={{ duration: 0.8, delay: 0.8 }}
        />
        <circle cx="158" cy="52" r="4" fill="#FDF0E6" />
        <motion.path
          d="M150 28 L155 18 L160 28 M155 18 L155 12"
          stroke="#00873E"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          initial={draw ? { opacity: 0 } : false}
          animate={draw ? { opacity: 1 } : false}
          transition={{ delay: 1.2 }}
        />
        <motion.text
          x="128"
          y="158"
          fill="#00873E"
          fontSize="36"
          fontWeight="700"
          fontFamily="Georgia, serif"
          initial={draw ? { opacity: 0, y: 10 } : false}
          animate={draw ? { opacity: 1, y: 0 } : false}
          transition={{ delay: 1.4 }}
        >
          4
        </motion.text>
      </svg>
      {size === "hero" && (
        <Image
          src="/brand/logo.jpeg"
          alt=""
          width={1}
          height={1}
          className="sr-only"
          priority
        />
      )}
    </div>
  );
}
