"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-medium tracking-wide uppercase transition-colors";

const variants = {
  primary:
    "bg-magenta text-white hover:bg-gradient-to-r hover:from-magenta hover:to-emerald shadow-md",
  secondary:
    "border-2 border-gold text-ink hover:bg-gold/20",
  ghost: "text-magenta hover:text-emerald underline-offset-4 hover:underline",
};

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
  type = "button",
  disabled,
  onClick,
}) {
  const cls = `${base} ${variants[variant]} ${className} ${disabled ? "opacity-50 pointer-events-none" : ""}`;

  const inner = (
    <motion.span
      className="flex items-center gap-2"
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick}>
      {inner}
    </button>
  );
}
