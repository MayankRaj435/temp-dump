import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import MarkReadButton from "@/components/admin/MarkReadButton";

export default async function AdminInquiriesPage() {
  const supabase = await createClient();
  const { data: inquiries } = await supabase
    .from("contact_inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl text-magenta">Inquiries</h1>
      <div className="mt-8 space-y-4">
        {(inquiries || []).map((q) => (
          <div
            key={q.id}
            className={`rounded-sm border p-6 ${
              q.read ? "border-gold/20 bg-white/40" : "border-magenta/30 bg-white/80"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium">{q.name}</p>
                <a
                  href={`mailto:${q.email}`}
                  className="text-sm text-emerald hover:underline"
                >
                  {q.email}
                </a>
                <p className="mt-1 text-xs text-ink/50">
                  {format(new Date(q.created_at), "PPp")}
                </p>
              </div>
              {!q.read && <MarkReadButton id={q.id} />}
            </div>
            <p className="mt-4 text-ink/80 whitespace-pre-wrap">{q.message}</p>
          </div>
        ))}
        {!inquiries?.length && (
          <p className="text-ink/50">No inquiries yet.</p>
        )}
      </div>
    </div>
  );
}
