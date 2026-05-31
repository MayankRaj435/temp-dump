"use client";

import { useState, useTransition } from "react";
import { upsertSitePage } from "@/lib/actions/admin";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function PageEditorForm({ page }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    startTransition(async () => {
      const result = await upsertSitePage(formData);
      setMessage(result.error || "Saved!");
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-gold/40 bg-white/60 p-6 space-y-4"
    >
      <h2 className="font-display text-lg text-emerald">
        {page ? `Edit: ${page.slug}` : "New page"}
      </h2>
      {page?.id && <input type="hidden" name="id" value={page.id} />}
      <Input label="Slug" name="slug" defaultValue={page?.slug} required />
      <Input label="Title" name="title" defaultValue={page?.title} required />
      <Textarea
        label="Body (Markdown)"
        name="body"
        defaultValue={page?.body}
        rows={10}
        required
      />
      <Input
        label="Sort order"
        name="sort_order"
        type="number"
        defaultValue={page?.sort_order ?? 0}
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={page?.published ?? false}
        />
        Published
      </label>
      {message && (
        <p className={`text-sm ${message === "Saved!" ? "text-emerald" : "text-red-600"}`}>
          {message}
        </p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save page"}
      </Button>
    </form>
  );
}
