"use client";

import { useState, useTransition } from "react";
import { upsertPost } from "@/lib/actions/admin";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function PostEditorForm({ post, className = "" }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    startTransition(async () => {
      const result = await upsertPost(formData);
      setMessage(result.error || "Saved!");
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-sm border border-gold/40 bg-white/60 p-6 space-y-4 ${className}`}
    >
      <h2 className="font-display text-lg text-emerald">
        {post ? `Edit: ${post.title}` : "New post"}
      </h2>
      {post?.id && <input type="hidden" name="id" value={post.id} />}
      <Input
        label="Slug"
        name="slug"
        defaultValue={post?.slug}
        required
        placeholder="my-post-slug"
      />
      <Input label="Title" name="title" defaultValue={post?.title} required />
      <Input label="Excerpt" name="excerpt" defaultValue={post?.excerpt} />
      <Textarea
        label="Body (Markdown)"
        name="body"
        defaultValue={post?.body}
        rows={8}
        required
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={post?.published ?? false}
        />
        Published
      </label>
      {message && (
        <p className={`text-sm ${message === "Saved!" ? "text-emerald" : "text-red-600"}`}>
          {message}
        </p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </Button>
    </form>
  );
}
