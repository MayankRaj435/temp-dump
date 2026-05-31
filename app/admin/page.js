import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: pendingBookings },
    { count: unreadInquiries },
    { count: draftPosts },
    { count: galleryCount },
  ] = await Promise.all([
    supabase
      .from("bookings")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("contact_inquiries")
      .select("*", { count: "exact", head: true })
      .eq("read", false),
    supabase
      .from("posts")
      .select("*", { count: "exact", head: true })
      .eq("published", false),
    supabase
      .from("gallery_items")
      .select("*", { count: "exact", head: true }),
  ]);

  const stats = [
    {
      label: "Pending bookings",
      value: pendingBookings ?? 0,
      href: "/admin/bookings",
    },
    {
      label: "Unread inquiries",
      value: unreadInquiries ?? 0,
      href: "/admin/inquiries",
    },
    { label: "Draft posts", value: draftPosts ?? 0, href: "/admin/journal" },
    { label: "Gallery items", value: galleryCount ?? 0, href: "/admin/gallery" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl text-magenta">Dashboard</h1>
      <p className="mt-2 text-ink/70">Manage your USC U4 atelier.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-sm border border-gold/40 bg-white/60 p-6 transition hover:border-magenta hover:shadow-md"
          >
            <p className="text-3xl font-display text-emerald">{s.value}</p>
            <p className="mt-2 text-sm text-ink/70">{s.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
