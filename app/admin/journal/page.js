import { createClient } from "@/lib/supabase/server";
import PostEditorForm from "@/components/admin/PostEditorForm";

export default async function AdminJournalPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl text-magenta">Journal</h1>
      <PostEditorForm className="mt-8" />
      <div className="mt-12 space-y-6">
        {(posts || []).map((post) => (
          <PostEditorForm key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
