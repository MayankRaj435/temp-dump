"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { submitContact } from "@/lib/actions/contact";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);
  const [error, setError] = useState(null);
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const formTransition = reduced ? { duration: 0 } : { duration: 0.45, ease };
  const errorTransition = reduced ? { duration: 0 } : { duration: 0.25, ease };

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.target);
    startTransition(async () => {
      const result = await submitContact(formData);
      if (result.error) setError(result.error);
      else setDone(true);
    });
  }

  if (done) {
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={formTransition}
        className="text-center py-12"
      >
        <motion.svg
          viewBox="0 0 80 80"
          className="mx-auto h-20 w-20 text-emerald"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
        >
          <motion.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <motion.path
            d="M25 42 L35 52 L55 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.3 }}
          />
        </motion.svg>
        <h3 className="mt-6 font-display text-2xl text-magenta">
          Message received
        </h3>
        <p className="mt-2 text-ink/70">
          Thank you. We will respond with the grace you deserve.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={formTransition}
    >
      <Input label="Name" name="name" required />
      <Input label="Email" name="email" type="email" required />
      <Textarea label="Message" name="message" required rows={5} />
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            initial={reduced ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={errorTransition}
            className="text-sm text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </motion.form>
  );
}
