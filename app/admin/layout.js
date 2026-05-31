import { requireAdmin } from "@/lib/auth";
import AdminNav from "@/components/admin/AdminNav";
import PageTransition from "@/components/layout/PageTransition";

export const metadata = {
  title: "Admin",
};

export default async function AdminLayout({ children }) {
  await requireAdmin();

  return (
    <div className="flex min-h-screen bg-cream">
      <AdminNav />
      <div className="flex-1 p-8">
        <PageTransition>{children}</PageTransition>
      </div>
    </div>
  );
}
