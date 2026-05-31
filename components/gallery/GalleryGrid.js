"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import ScrollReveal from "@/components/layout/ScrollReveal";

export default function GalleryGrid({ items }) {
  const [lightbox, setLightbox] = useState(null);
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const cardMotion = reduced
    ? {}
    : {
        whileHover: { y: -4 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.3, ease },
      };

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <ScrollReveal key={item.id} delay={(i % 6) * 0.05} className="mb-4 break-inside-avoid">
            <motion.button
              type="button"
              onClick={() => setLightbox(item)}
              className="group relative block w-full overflow-hidden rounded-sm border border-gold/30 transition-shadow duration-500 hover:shadow-xl"
              {...cardMotion}
            >
              <Image
                src={item.url || "/brand/logo.jpeg"}
                alt={item.title}
                width={600}
                height={800}
                className="w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 p-4 text-left">
                <p className="font-display text-cream">{item.title}</p>
                {item.caption && (
                  <p className="text-xs text-cream/70">{item.caption}</p>
                )}
              </div>
            </motion.button>
          </ScrollReveal>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 text-cream"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.35, ease }}
              className="relative max-h-[90vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.url || "/brand/logo.jpeg"}
                alt={lightbox.title}
                width={1200}
                height={1600}
                className="max-h-[85vh] w-auto object-contain"
              />
              <p className="mt-4 text-center font-display text-xl text-cream">
                {lightbox.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
