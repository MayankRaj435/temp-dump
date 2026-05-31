import { createClient } from "@/lib/supabase/server";
import PageEditorForm from "@/components/admin/PageEditorForm";

export default async function AdminPagesPage() {
  const supabase = await createClient();
  const { data: pages } = await supabase
    .from("site_pages")
    .select("*")
    .order("sort_order");

  return (
    <div>
      <h1 className="font-display text-3xl text-magenta">Site pages</h1>
      <div className="mt-8 space-y-8">
        {(pages || []).map((page) => (
          <PageEditorForm key={page.id} page={page} />
        ))}
        <PageEditorForm />
      </div>
    </div>
  );
}
