"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/journal", label: "Journal" },
  { href: "/book", label: "Book" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const headerInitial = reduced ? false : { opacity: 0, y: -8 };
  const headerTransition = reduced ? { duration: 0 } : { duration: 0.45, ease };
  const menuVariants = {
    open: {
      height: "auto",
      opacity: 1,
      transition: {
        duration: 0.35,
        ease,
        when: "beforeChildren",
        staggerChildren: 0.05,
        delayChildren: 0.05,
      },
    },
    closed: {
      height: 0,
      opacity: 0,
      transition: {
        duration: 0.2,
        ease,
        when: "afterChildren",
        staggerChildren: 0.03,
        staggerDirection: -1,
      },
    },
  };
  const itemVariants = {
    open: { opacity: 1, y: 0 },
    closed: { opacity: 0, y: -6 },
  };

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-gold/30 bg-cream/90 backdrop-blur-md"
      initial={headerInitial}
      animate={{ opacity: 1, y: 0 }}
      transition={headerTransition}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <BrandLogo size="nav" animate={false} />
          <span className="font-display text-lg font-semibold tracking-tight text-magenta">
            USC · U4
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`relative text-sm font-medium uppercase tracking-wider transition ${
                  pathname === l.href ? "text-magenta" : "text-ink/70 hover:text-emerald"
                }`}
              >
                {l.label}
                {pathname === l.href && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-magenta" />
                )}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={user ? "/account" : "/login"}
              className="text-sm font-medium uppercase tracking-wider text-gold hover:text-magenta"
            >
              {user ? "Account" : "Sign in"}
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden text-ink transition-transform duration-300 active:scale-95"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open &&
          (reduced ? (
            <div className="border-t border-gold/30 bg-cream px-4 py-4 md:hidden">
              <ul className="flex flex-col gap-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-1 text-sm uppercase tracking-wider"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={user ? "/account" : "/login"} onClick={() => setOpen(false)}>
                    {user ? "Account" : "Sign in"}
                  </Link>
                </li>
              </ul>
            </div>
          ) : (
            <motion.div
              className="border-t border-gold/30 bg-cream px-4 py-4 md:hidden"
              style={{ overflow: "hidden" }}
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <ul className="flex flex-col gap-3">
                {links.map((l) => (
                  <motion.li key={l.href} variants={itemVariants}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-1 text-sm uppercase tracking-wider"
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
                <motion.li variants={itemVariants}>
                  <Link href={user ? "/account" : "/login"} onClick={() => setOpen(false)}>
                    {user ? "Account" : "Sign in"}
                  </Link>
                </motion.li>
              </ul>
            </motion.div>
          ))}
      </AnimatePresence>
    </motion.header>
  );
}
