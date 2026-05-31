"use client";

import { useState, useTransition } from "react";
import { upsertGalleryItem } from "@/lib/actions/admin";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function GalleryUploadForm({ className = "" }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    startTransition(async () => {
      const result = await upsertGalleryItem(formData);
      setMessage(result.error || "Uploaded!");
      if (!result.error) e.target.reset();
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-sm border border-gold/40 bg-white/60 p-6 space-y-4 ${className}`}
    >
      <h2 className="font-display text-lg text-emerald">Add image</h2>
      <Input label="Title" name="title" required />
      <Input label="Caption" name="caption" />
      <Input label="Sort order" name="sort_order" type="number" defaultValue={0} />
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-gold">
          Image file
        </span>
        <input
          type="file"
          name="file"
          accept="image/*"
          required
          className="w-full text-sm"
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked />
        Published
      </label>
      {message && (
        <p className={`text-sm ${message.includes("!") ? "text-emerald" : "text-red-600"}`}>
          {message}
        </p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? "Uploading…" : "Upload"}
      </Button>
    </form>
  );
}
