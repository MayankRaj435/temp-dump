"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/actions/auth";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/journal", label: "Journal" },
  { href: "/admin/pages", label: "Pages" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const navInitial = reduced ? false : { opacity: 0, x: -8 };
  const navTransition = reduced ? { duration: 0 } : { duration: 0.45, ease };

  return (
    <motion.aside
      className="w-56 shrink-0 border-r border-gold/40 bg-ink p-6 text-cream min-h-screen"
      initial={navInitial}
      animate={{ opacity: 1, x: 0 }}
      transition={navTransition}
    >
      <Link href="/" className="font-display text-lg text-magenta">
        USC · U4
      </Link>
      <p className="mt-1 text-xs uppercase tracking-wider text-gold">Admin</p>
      <nav className="mt-8 flex flex-col gap-2">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`rounded-sm px-3 py-2 text-sm transition-transform duration-300 ${
              pathname === l.href
                ? "bg-magenta text-white"
                : "text-cream/80 hover:bg-gold/20 hover:translate-x-1"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <form action={signOut} className="mt-8">
        <button
          type="submit"
          className="text-xs uppercase tracking-wider text-cream/60 transition hover:text-mint"
        >
          Sign out
        </button>
      </form>
    </motion.aside>
  );
}
