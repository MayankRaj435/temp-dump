"use client";

import { useTransition } from "react";
import { deleteGalleryItem } from "@/lib/actions/admin";

export default function DeleteGalleryButton({ id }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (confirm("Delete this image?")) {
          startTransition(() => deleteGalleryItem(id));
        }
      }}
      className="mt-2 text-xs uppercase text-red-600 hover:underline"
    >
      {pending ? "…" : "Delete"}
    </button>
  );
}
