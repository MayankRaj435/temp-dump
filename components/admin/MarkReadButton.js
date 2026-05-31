"use client";

import { useTransition } from "react";
import { markInquiryRead } from "@/lib/actions/admin";

export default function MarkReadButton({ id }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => markInquiryRead(id))}
      className="text-xs uppercase tracking-wider text-gold hover:text-magenta"
    >
      {pending ? "…" : "Mark read"}
    </button>
  );
}
